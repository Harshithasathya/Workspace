
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiRequest, Content } from "@/lib/api";
import { ArrowLeft, PlayCircle, AlertCircle } from "lucide-react";

interface PlaybackResponse {
  success: boolean;
  data?: {
    id: number;
    session_token?: string;
  };
  message?: string;
}

export default function PlayerPage() {
  const params = useParams();
  const id = String(params.id);

  const [item, setItem] = useState<Content | null>(null);
  const [message, setMessage] = useState("Starting playback session...");
  const [loading, setLoading] = useState(true);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    async function initializePlayer() {
      try {
        const contentResult = await apiRequest<{ data: Content }>(
          `/content/${id}`
        );

        setItem(contentResult.data);

        const playback = await apiRequest<PlaybackResponse>(
          "/playback/start",
          {
            method: "POST",
            body: JSON.stringify({
              content_id: Number(id),
              device_id: "streamsphere-web",
            }),
          }
        );

        setSessionStarted(true);
        setMessage(
          playback.message || "Playback session started successfully."
        );

        const media = contentResult.data as Content & {
          video_url?: string;
          stream_url?: string;
        };

        setVideoUrl(media.video_url || media.stream_url || "");
      } catch (err) {
        setMessage(
          err instanceof Error ? err.message : "Unable to start playback."
        );
      } finally {
        setLoading(false);
      }
    }

    initializePlayer();
  }, [id]);

  return (
    <div className="page-container">
      <Link href={`/content/${id}`} className="muted">
        <ArrowLeft size={16} style={{ display: "inline" }} /> Back to details
      </Link>

      <div
        style={{
          marginTop: 25,
          background: "#000",
          borderRadius: 15,
          overflow: "hidden",
          border: "1px solid #303749",
        }}
      >
        {videoUrl && sessionStarted ? (
          <video
            controls
            autoPlay
            className="content-poster"
            style={{ aspectRatio: "16 / 9", background: "#000" }}
            src={videoUrl}
          />
        ) : (
          <div
            style={{
              minHeight: 400,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 25,
              textAlign: "center",
              background: "linear-gradient(135deg, #17122b, #090b12)",
            }}
          >
            <PlayCircle size={70} color="#a78bfa" />

            <h2 style={{ marginTop: 20 }}>
              {item?.title || "StreamSphere Player"}
            </h2>

            {loading ? (
              <p className="muted">Initializing playback...</p>
            ) : (
              <>
                <p className="muted" style={{ marginTop: 12 }}>
                  {message}
                </p>
                {!videoUrl && (
                  <p className="muted" style={{ marginTop: 10 }}>
                    A playable media delivery URL is not available for this
                    title yet.
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div className="section-heading">
        <h2>{item?.title || "Video Player"}</h2>
      </div>

      {!loading && !sessionStarted && (
        <div className="empty-state">
          <AlertCircle size={25} />
          <p>{message}</p>
        </div>
      )}

      {sessionStarted && (
        <p className="success-message">
          Playback session is active.
        </p>
      )}
    </div>
  );
}
