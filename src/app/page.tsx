"use client";

import { useMemo, useRef, useState } from "react";
import { EVENT_DATA } from "@/data/event";
import { OpeningCurtain } from "@/components/OpeningCurtain";
import { AutoScrollController } from "@/components/AutoScrollController";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { CountdownSection } from "@/components/CountdownSection";
import { EventDetailsSection } from "@/components/EventDetailsSection";
import { ResourcePersonSection } from "@/components/ResourcePersonSection";
import { CommitteesSection } from "@/components/CommitteesSection";
import { LocationSection } from "@/components/LocationSection";
import { ClosingSection } from "@/components/ClosingSection";
import { PosterModal } from "@/components/PosterModal";

export default function HomePage() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [posterOpen, setPosterOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const shareMessage = useMemo(() => {
    const pageUrl =
      typeof window !== "undefined" ? window.location.href : "";
    return [
      EVENT_DATA.bismillahArabic,
      "",
      `*${EVENT_DATA.fullTitleKn}*`,
      EVENT_DATA.subtitleEn,
      "",
      `📅 ${EVENT_DATA.schedule.dateEn}`,
      `⏰ ${EVENT_DATA.schedule.timeDisplay}`,
      `📍 ${EVENT_DATA.venue.nameDisplay} (${EVENT_DATA.venue.category})`,
      `🎙️ ${EVENT_DATA.resourcePersons[0].fullKn}`,
      `🎙️ ${EVENT_DATA.resourcePersons[1].fullKn}`,
      "",
      `Organised by:`,
      `• ${EVENT_DATA.organisers[0].nameKn}`,
      `• ${EVENT_DATA.organisers[1].nameKn}`,
      "",
      `🗺️ Google Maps: ${EVENT_DATA.venue.mapsUrl}`,
      pageUrl ? `🔗 Invitation: ${pageUrl}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }, []);

  const handleOpenInvitation = () => {
    setInvitationOpened(true);

    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.muted = false;
      setVideoMuted(false);
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setVideoPlaying(true);
          })
          .catch(() => {
            vid.muted = true;
            setVideoMuted(true);
            vid
              .play()
              .then(() => setVideoPlaying(true))
              .catch(() => {});
          });
      }
    }
  };

  const handleToggleVideoPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setVideoPlaying(true))
        .catch(() => {});
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  const handleToggleVideoMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    vid.muted = nextMuted;
    setVideoMuted(nextMuted);
  };

  const handleShareWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative min-h-screen bg-[#FAFAF5] text-[#183223]">
      <OpeningCurtain isOpen={invitationOpened} onOpen={handleOpenInvitation} />

      {invitationOpened && (
        <>
          <Navbar
            onOpenPoster={() => setPosterOpen(true)}
            onShareWhatsApp={handleShareWhatsApp}
          />
          <AutoScrollController active={invitationOpened} />
        </>
      )}

      <main>
        <HeroSection
          onOpenPoster={() => setPosterOpen(true)}
          videoRef={videoRef}
          videoPlaying={videoPlaying}
          videoMuted={videoMuted}
          onToggleVideoPlay={handleToggleVideoPlay}
          onToggleVideoMute={handleToggleVideoMute}
          onVideoPlayStateChange={setVideoPlaying}
        />
        <AboutSection onOpenPoster={() => setPosterOpen(true)} />
        <CountdownSection />
        <EventDetailsSection />
        <ResourcePersonSection />
        <CommitteesSection />
        <LocationSection />
        <ClosingSection
          onShareWhatsApp={handleShareWhatsApp}
          shareMessage={shareMessage}
        />
      </main>

      <PosterModal isOpen={posterOpen} onClose={() => setPosterOpen(false)} />
    </div>
  );
}
