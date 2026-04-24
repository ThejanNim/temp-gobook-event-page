import { useState } from "react";
import { format } from "date-fns";
import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import Accordion from "../components/Accordion";
import HoloCard from "../components/HoloCard";
import { eventData, tenantData, hostsData, attendeesData } from "../data/eventData";

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string;

const month = format(new Date(eventData.startAt), "MMM");
const day = format(new Date(eventData.startAt), "d");
const weekday = format(new Date(eventData.startAt), "EEEE");
const startTime = format(new Date(eventData.startAt), "h:mma").toUpperCase();
const endTime = format(new Date(eventData.endAt), "h:mma").toUpperCase();
const timeRange = `${startTime} - ${endTime}`;

const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(eventData.location.name)}&query_place_id=${eventData.location.placeId}`;
const mapCenter = { lat: eventData.location.latitude, lng: eventData.location.longitude };

interface EventPageProps {
  onBookNow: () => void;
}

export default function EventPage({ onBookNow }: EventPageProps) {
  const [descExpanded, setDescExpanded] = useState(false);
  const [attendeesModalOpen, setAttendeesModalOpen] = useState(false);
  const startingTicket = eventData.tickets[0];

  return (
    <>
      <div className="h-full min-h-screen w-full" style={{ background: "linear-gradient(to bottom, rgb(74, 4, 78), rgb(74, 4, 78))" }}>
        <div className="mx-auto flex min-h-screen flex-col items-center justify-between">
          <div className="flex w-full flex-col gap-2">

            <div className="mx-auto w-full py-2 max-sm:px-4 md:max-w-[671px] lg:max-w-[864px] xl:max-w-[1200px]">
              <div className="flex justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={tenantData.logo}
                    alt={tenantData.name}
                    className="h-6 w-6 rounded-[8px] object-contain"
                  />
                  <span className="mobile-headline sm:web-headline text-text-primary-default">{tenantData.name}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={onBookNow}
                    className="min-w-fit flex gap-1 cursor-pointer items-center justify-center rounded-[999px] bg-neutral-50 text-neutral-900 hover:bg-neutral-100 h-10 px-4 py-2 web-subheadline"
                  >
                    Login
                  </button>
                </div>
              </div>
            </div>

            <div className="mx-auto flex w-full flex-col gap-9 md:max-w-2xl lg:max-w-[864px] xl:max-w-[1200px]">
              <div>
                <div className="flex w-full flex-col justify-between pt-2 pb-4 max-sm:gap-4 md:flex-row-reverse md:pt-4 xl:pb-6">
                  <div className="px-4 max-sm:mx-auto md:px-0">
                    <HoloCard
                      src={eventData.banner}
                      alt="event banner"
                      className="aspect-square md:size-[328px] lg:size-[355px] xl:size-[495px]"
                    />
                  </div>

                  <div className="px-4 md:px-0">
                    <div className="flex flex-col gap-5 md:w-[328px] lg:w-[428px] xl:w-[495px]">
                      <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-1">
                          <div className="flex h-[34px] items-center justify-between">
                            <div className="flex gap-1 text-white/60">
                              <svg xmlns="http://www.w3.org/2000/svg" height="20px" fill="currentColor" viewBox="0 -960 960 960" width="20px" className="fill-white/60">
                                <path d="M480-96q-79 0-149-30t-122.5-82.5Q156-261 126-331T96-480q0-80 30-149.5t82.5-122Q261-804 331-834t149-30q80 0 149.5 30t122 82.5Q804-699 834-629.5T864-480q0 79-30 149t-82.5 122.5Q699-156 629.5-126T480-96Zm0-75q17-17 34-63.5T540-336H420q9 55 26 101.5t34 63.5Zm-91-10q-14-30-24.5-69T347-336H204q29 57 77 97.5T389-181Zm182 0q60-17 108-57.5t77-97.5H613q-7 47-17.5 86T571-181ZM177-408h161q-2-19-2.5-37.5T335-482q0-18 .5-35.5T338-552H177q-5 19-7 36.5t-2 35.5q0 18 2 35.5t7 36.5Zm234 0h138q2-20 2.5-37.5t.5-34.5q0-17-.5-35t-2.5-37H411q-2 19-2.5 37t-.5 35q0 17 .5 35t2.5 37Zm211 0h161q5-19 7-36.5t2-35.5q0-18-2-36t-7-36H622q2 19 2.5 37.5t.5 36.5q0 18-.5 35.5T622-408Zm-9-216h143q-29-57-77-97.5T571-779q14 30 24.5 69t17.5 86Zm-193 0h120q-9-55-26-101.5T480-789q-17 17-34 63.5T420-624Zm-216 0h143q7-47 17.5-86t24.5-69q-60 17-108 57.5T204-624Z" />
                              </svg>
                              <div className="mobile-callout">Public</div>
                            </div>
                          </div>
                          <h1 className="mobile-display-1 text-text-primary-default lg:web-display-2">{eventData.name}</h1>
                        </div>

                        <div className="flex flex-col gap-4">
                          <div className="flex gap-4">
                            <div className="bg-white/[0.08] text-text-primary-default rounded-[12px] flex size-[60px] shrink-0 flex-col items-center justify-center">
                              <div className="mobile-caption uppercase">{month}</div>
                              <div className="mobile-title-2">{day}</div>
                            </div>
                            <div className="flex flex-col items-start justify-center">
                              <div className="flex items-center gap-2">
                                <div className="mobile-title-3 text-text-primary-default">{weekday}</div>
                                <button aria-label="Add to calendar" className="flex cursor-pointer items-center justify-center">
                                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className="fill-white/60 size-5">
                                    <path d="M680-80v-120H560v-80h120v-120h80v120h120v80H760v120h-80Zm-480-80q-33 0-56.5-23.5T120-240v-480q0-33 23.5-56.5T200-800h40v-80h80v80h240v-80h80v80h40q33 0 56.5 23.5T760-720v244q-20-3-40-3t-40 3v-84H200v320h280q0 20 3 40t11 40H200Zm0-480h480v-80H200v80Zm0 0v-80 80Z" />
                                  </svg>
                                </button>
                              </div>
                              <div className="mobile-body text-text-label">{timeRange}</div>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <div className="bg-white/[0.08] rounded-[12px] flex size-[60px] shrink-0 items-center justify-center">
                              <svg width="19" height="27" viewBox="0 0 19 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9.33333 26.6667C6.97778 26.6667 5.05556 26.2944 3.56667 25.55C2.07778 24.8056 1.33333 23.8444 1.33333 22.6667C1.33333 22.1333 1.49444 21.6389 1.81667 21.1833C2.13889 20.7278 2.58889 20.3333 3.16667 20L5.26667 21.9667C5.06667 22.0556 4.85 22.1556 4.61667 22.2667C4.38333 22.3778 4.2 22.5111 4.06667 22.6667C4.35556 23.0222 5.02222 23.3333 6.06667 23.6C7.11111 23.8667 8.2 24 9.33333 24C10.4667 24 11.5611 23.8667 12.6167 23.6C13.6722 23.3333 14.3444 23.0222 14.6333 22.6667C14.4778 22.4889 14.2778 22.3444 14.0333 22.2333C13.7889 22.1222 13.5556 22.0222 13.3333 21.9333L15.4 19.9333C16.0222 20.2889 16.5 20.6944 16.8333 21.15C17.1667 21.6056 17.3333 22.1111 17.3333 22.6667C17.3333 23.8444 16.5889 24.8056 15.1 25.55C13.6111 26.2944 11.6889 26.6667 9.33333 26.6667ZM9.36667 19.3333C11.5667 17.7111 13.2222 16.0833 14.3333 14.45C15.4444 12.8167 16 11.1778 16 9.53333C16 7.26667 15.2778 5.55556 13.8333 4.4C12.3889 3.24444 10.8889 2.66667 9.33333 2.66667C7.77778 2.66667 6.27778 3.24444 4.83333 4.4C3.38889 5.55556 2.66667 7.26667 2.66667 9.53333C2.66667 11.0222 3.21111 12.5722 4.3 14.1833C5.38889 15.7944 7.07778 17.5111 9.36667 19.3333ZM9.33333 22.6667C6.2 20.3556 3.86111 18.1111 2.31667 15.9333C0.772222 13.7556 0 11.6222 0 9.53333C0 7.95555 0.283333 6.57222 0.85 5.38333C1.41667 4.19444 2.14444 3.2 3.03333 2.4C3.92222 1.6 4.92222 1 6.03333 0.6C7.14444 0.2 8.24444 0 9.33333 0C10.4222 0 11.5222 0.2 12.6333 0.6C13.7444 1 14.7444 1.6 15.6333 2.4C16.5222 3.2 17.25 4.19444 17.8167 5.38333C18.3833 6.57222 18.6667 7.95555 18.6667 9.53333C18.6667 11.6222 17.8944 13.7556 16.35 15.9333C14.8056 18.1111 12.4667 20.3556 9.33333 22.6667ZM9.33333 12C10.0667 12 10.6944 11.7389 11.2167 11.2167C11.7389 10.6944 12 10.0667 12 9.33333C12 8.6 11.7389 7.97222 11.2167 7.45C10.6944 6.92778 10.0667 6.66667 9.33333 6.66667C8.6 6.66667 7.97222 6.92778 7.45 7.45C6.92778 7.97222 6.66667 8.6 6.66667 9.33333C6.66667 10.0667 6.92778 10.6944 7.45 11.2167C7.97222 11.7389 8.6 12 9.33333 12Z" fill="white" />
                              </svg>
                            </div>
                            <div className="flex flex-col items-start justify-center">
                              <div className="flex items-center gap-2">
                                <div className="mobile-title-3 text-text-primary-default max-w-[200px] truncate lg:max-w-[300px] xl:max-w-[350px]">
                                  {eventData.location.name}
                                </div>
                                <a
                                  href={googleMapsUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="See direction"
                                  className="flex cursor-pointer items-center justify-center"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#F8FAFC" className="fill-white/60 size-5">
                                    <path d="M480-40q-91 0-171.5-34.5t-140-94q-59.5-59.5-94-140T40-480q0-92 34.5-172t94-139.5q59.5-59.5 140-94T480-920q92 0 172 34.5t139.5 94Q851-732 885.5-652T920-480q0 91-34.5 171.5t-94 140Q732-109 652-74.5T480-40Zm0-440Zm-25 311q10 10 23 10t23-10l288-288q10-10 10-24t-10-24L501-793q-10-10-23-10t-23 10L167-505q-10 10-10 24t10 24l288 288ZM319-361v-160q0-18 11-29t29-11h166l-42-44 56-56 140 140-140 140-56-56 42-44H399v120h-80Zm161 241q151 0 255.5-104.5T840-480q0-151-104.5-255.5T480-840q-151 0-255.5 104.5T120-480q0 151 104.5 255.5T480-120Z" />
                                  </svg>
                                </a>
                              </div>
                              <div className="mobile-body text-text-label max-w-[200px] truncate lg:max-w-[300px] xl:max-w-[350px]">
                                {eventData.location.city}, {eventData.location.province}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex w-full flex-col justify-between md:flex-row">
                  <div className="flex flex-col gap-16 px-4 md:w-[328px] md:px-0 lg:w-[355px] xl:w-[395px]">
                    <div className="flex w-full flex-col gap-6">
                      {eventData.details && (
                        <div className="border-b border-white/10 flex flex-col gap-2 pb-4">
                          <div className="mobile-subheadline sm:web-subheadline text-text-primary-default">Description</div>
                          <div className="relative">
                            <p
                              className="mobile-callout sm:web-callout text-text-label whitespace-pre-wrap"
                              style={!descExpanded ? { display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" } : {}}
                            >
                              {eventData.details}
                            </p>
                            {eventData.details.length > 100 && (
                              <button onClick={() => setDescExpanded(!descExpanded)} className="text-text-primary-default web-callout cursor-pointer">
                                {descExpanded ? "see less" : "see more"}
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="border-b border-white/10 flex flex-col gap-2 pb-4">
                        <div className="web-subheadline text-text-primary-default">Hosted by</div>
                        {hostsData.map((host) => (
                          <div key={host.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {host.profileImage ? (
                                <img src={host.profileImage} alt="host profile" className="rounded-full border border-white/20 size-6 object-cover" />
                              ) : (
                                <div className="size-6 rounded-full bg-neutral-700 flex items-center justify-center text-xs text-white">
                                  {host.firstName[0]}
                                </div>
                              )}
                              <h4 className="mobile-subheadline sm:web-callout text-text-label">{host.firstName}</h4>
                            </div>
                            <div className="flex items-center gap-4" />
                          </div>
                        ))}
                      </div>

                      {attendeesData.users.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setAttendeesModalOpen(true)}
                          className="border-b border-white/10 flex w-full cursor-pointer flex-col gap-2 pb-4 text-left"
                        >
                          <div className="web-subheadline text-text-primary-default">{attendeesData.totalTicketsCount} Going</div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center">
                              {attendeesData.users.slice(0, 5).map((user, i) => (
                                <div
                                  key={user.id}
                                  style={{ zIndex: i + 1, marginLeft: i === 0 ? 0 : -5, width: 28, height: 28, flexShrink: 0, position: "relative", clipPath: "circle(50%)" }}
                                >
                                  {user.profileImage ? (
                                    <img src={user.profileImage} alt={user.name} width={28} height={28} className="h-full w-full object-cover" />
                                  ) : (
                                    <div className="h-full w-full rounded-full bg-neutral-700 flex items-center justify-center text-xs text-white">
                                      {user.name[0]}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                            <p className="web-callout text-text-label">{attendeesData.users[0]?.name}</p>
                          </div>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="z-50 w-full py-4 max-md:fixed max-md:bottom-0 max-md:px-4 md:w-[328px] md:self-end lg:w-[355px] xl:w-[496px]">
                    <div className="rounded-[999px] bg-white/[0.06] ring-white/20 flex py-2 pr-2 pl-5 shadow-[0_0px_30px_0_rgba(0,0,0,0.25)] ring-2 backdrop-blur-[30px] md:gap-4">
                      {startingTicket && (
                        <div className="flex-1">
                          <div className="mobile-callout text-text-label">Starting from</div>
                          <div className="web-headline text-text-primary-default">
                            {startingTicket.isFree ? "Free" : `Rs. ${new Intl.NumberFormat("en-IN").format(startingTicket.price)}`}
                          </div>
                        </div>
                      )}
                      <button
                        onClick={onBookNow}
                        className="min-w-fit flex gap-1 cursor-pointer items-center justify-center rounded-[999px] bg-neutral-50 text-neutral-900 hover:bg-neutral-100 h-12 p-4 web-headline w-fit"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-col gap-5 pb-[88px] sm:pb-0">
                <div className="flex w-full justify-between max-sm:px-4 md:max-w-[671px] lg:max-w-[864px] xl:max-w-[1200px]">
                  <div className="flex w-full flex-col gap-8">
                    <div className="flex flex-col gap-4">
                      <div className="text-text-primary-default mobile-title-2 sm:web-title-2 items-start text-left">Where we'll meet</div>
                      <div className="flex w-full flex-col gap-2.5">
                        <div className="flex w-full justify-between">
                          <div className="flex flex-col">
                            <div className="mobile-headline text-text-primary-default">{eventData.location.name}</div>
                            <div className="mobile-callout text-text-label">{eventData.location.city}, {eventData.location.province}</div>
                          </div>
                        </div>
                        <div className="relative h-[266px] w-full overflow-hidden rounded-lg">
                          <a
                            href={googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute inset-0 h-full w-full"
                            style={{ zIndex: 1 }}
                          >
                            {GOOGLE_MAPS_API_KEY && (
                              <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
                                <Map
                                  center={mapCenter}
                                  zoom={15}
                                  mapId="DEMO_MAP_ID"
                                  disableDefaultUI={true}
                                  className="pointer-events-none h-full w-full"
                                  colorScheme="DARK"
                                  gestureHandling="none"
                                  disableDoubleClickZoom={true}
                                >
                                  <AdvancedMarker position={mapCenter} />
                                </Map>
                              </APIProvider>
                            )}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-white/10 flex gap-5 py-4">
                      <button className="web-subheadline text-white/40 cursor-pointer p-0 border-none bg-transparent">Report</button>
                      <button className="web-subheadline text-white/40 cursor-pointer p-0 border-none bg-transparent">Contact the host</button>
                    </div>

                    <div className="md:hidden">
                      <div className="flex flex-col items-start gap-4 pb-4">
                        <span className="web-title-2 text-text-primary-default">Questions? Answers.</span>
                        <Accordion items={eventData.questionsAndAnswers} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full max-sm:px-4 md:w-[328px] lg:w-[355px]">
                  <div className="md:hidden mx-auto flex w-full flex-col gap-4 py-2">
                    <div className="border-t border-white/10 flex flex-col gap-5 py-4 sm:gap-4">
                      <div className="flex flex-col gap-5 sm:flex-row sm:justify-between">
                        <div className="flex gap-5">
                          <a href="#" className="web-callout text-text-label cursor-pointer">Terms</a>
                          <a href="#" className="web-callout text-text-label cursor-pointer">Privacy</a>
                          <button className="web-callout text-text-label cursor-pointer bg-transparent border-none p-0">Pricing</button>
                        </div>
                        <div className="flex w-full justify-between gap-4 sm:w-auto sm:justify-start">
                          <a href="mailto:support@gobook.lk" aria-label="Email gobook" className="web-callout text-text-label cursor-pointer">Support</a>
                          <div className="flex gap-4">
                            <a href="https://www.gobookhq.com/" aria-label="gobook" target="_blank" rel="noopener noreferrer">
                              <svg xmlns="http://www.w3.org/2000/svg" height="20px" fill="currentColor" viewBox="0 -960 960 960" width="20px" className="fill-white/60">
                                <path d="M480-96q-79 0-149-30t-122.5-82.5Q156-261 126-331T96-480q0-80 30-149.5t82.5-122Q261-804 331-834t149-30q80 0 149.5 30t122 82.5Q804-699 834-629.5T864-480q0 79-30 149t-82.5 122.5Q699-156 629.5-126T480-96Zm0-75q17-17 34-63.5T540-336H420q9 55 26 101.5t34 63.5Zm-91-10q-14-30-24.5-69T347-336H204q29 57 77 97.5T389-181Zm182 0q60-17 108-57.5t77-97.5H613q-7 47-17.5 86T571-181ZM177-408h161q-2-19-2.5-37.5T335-482q0-18 .5-35.5T338-552H177q-5 19-7 36.5t-2 35.5q0 18 2 35.5t7 36.5Zm234 0h138q2-20 2.5-37.5t.5-34.5q0-17-.5-35t-2.5-37H411q-2 19-2.5 37t-.5 35q0 17 .5 35t2.5 37Zm211 0h161q5-19 7-36.5t2-35.5q0-18-2-36t-7-36H622q2 19 2.5 37.5t.5 36.5q0 18-.5 35.5T622-408Zm-9-216h143q-29-57-77-97.5T571-779q14 30 24.5 69t17.5 86Zm-193 0h120q-9-55-26-101.5T480-789q-17 17-34 63.5T420-624Zm-216 0h143q7-47 17.5-86t24.5-69q-60 17-108 57.5T204-624Z" />
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden md:block">
                <div className="flex flex-col items-start gap-4 pb-4">
                  <span className="web-title-2 text-text-primary-default">Questions? Answers.</span>
                  <Accordion items={eventData.questionsAndAnswers} />
                </div>
              </div>
            </div>
          </div>

          <div className="w-full max-md:hidden md:max-w-2xl lg:max-w-[864px] xl:max-w-[1200px] mx-auto">
            <div className="border-t border-white/10 flex flex-col gap-5 py-4 sm:gap-4">
              <div className="flex flex-col gap-5 sm:flex-row sm:justify-between">
                <div className="flex gap-5">
                  <a href="#" className="web-callout text-text-label cursor-pointer">Terms</a>
                  <a href="#" className="web-callout text-text-label cursor-pointer">Privacy</a>
                  <button className="web-callout text-text-label cursor-pointer bg-transparent border-none p-0">Pricing</button>
                </div>
                <div className="flex w-full justify-between gap-4 sm:w-auto sm:justify-start">
                  <a href="mailto:support@gobook.lk" aria-label="Email gobook" className="web-callout text-text-label cursor-pointer">Support</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {attendeesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-black/50" onClick={() => setAttendeesModalOpen(false)}>
          <div
            className="rounded-[12px] w-[343px] bg-[#171717] p-4 flex flex-col gap-5 max-sm:mb-5 sm:w-[430px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              <h3 className="web-title-3 text-text-primary-default">{attendeesData.totalTicketsCount} Attending</h3>
              <p className="mobile-body text-text-label">Guests who have not completed their profile are not shown.</p>
            </div>
            <div className="space-y-1 overflow-y-auto pr-1">
              {attendeesData.users.map((user) => (
                <div key={user.id} className="flex items-center justify-between rounded-[10px] py-1">
                  <div className="flex items-center gap-2">
                    <div className="h-[28px] w-[28px] overflow-hidden rounded-full bg-[#262626]">
                      {user.profileImage ? (
                        <img src={user.profileImage} alt={user.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-xs text-white">{user.name[0]}</div>
                      )}
                    </div>
                    <p className="web-subheadline text-text-primary-default">{user.name}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={() => setAttendeesModalOpen(false)}
                className="flex-1 rounded-[999px] bg-neutral-50 text-neutral-900 hover:bg-neutral-100 h-12 px-4 web-headline cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
