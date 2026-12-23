import { io } from "socket.io-client";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Copy,
  Check,
  Users,
  ShieldCheck,
  ArrowLeft,
  LoaderCircle,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";
import "./RoomPage.css";

const API_URL = import.meta.env.VITE_API_URL || "https://bidxi.onrender.com";

const DEFAULT_PLAYERS = [
  // Set 1 - Marquee Batters
  { set: "Set 1", category: "Marquee Batters", playerName: "Virat Kohli", role: "Right Handed Batter", country: "India", basePrice: 2.0, imagePath: "virat.jpg" },
  { set: "Set 1", category: "Marquee Batters", playerName: "Rohit Sharma", role: "Right Handed Batter", country: "India", basePrice: 2.0, imagePath: "rohit.jpg" },
  { set: "Set 1", category: "Marquee Batters", playerName: "AB de Villiers", role: "Right Handed Batter", country: "South Africa", basePrice: 2.0, imagePath: "abd.jpg" },
  { set: "Set 1", category: "Marquee Batters", playerName: "Suryakumar Yadav", role: "Right Handed Batter", country: "India", basePrice: 2.0, imagePath: "sky.jpg" },

  // Set 2 - Batters
  { set: "Set 2", category: "Batters", playerName: "Shubman Gill", role: "Right Handed Batter", country: "India", basePrice: 2.0, imagePath: "gill.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Yashasvi Jaiswal", role: "Left Handed Batter", country: "India", basePrice: 2.0, imagePath: "jaiswal.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Chris Gayle", role: "Left Handed Batter", country: "West Indies", basePrice: 2.0, imagePath: "gayle.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Suresh Raina", role: "Left Handed Batter", country: "India", basePrice: 1.5, imagePath: "raina.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Shreyas Iyer", role: "Right Handed Batter", country: "India", basePrice: 1.5, imagePath: "shreyas.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Ruturaj Gaikwad", role: "Right Handed Batter", country: "India", basePrice: 1.5, imagePath: "ruturaj.png" },
  { set: "Set 2", category: "Batters", playerName: "Rinku Singh", role: "Left Handed Batter", country: "India", basePrice: 1.0, imagePath: "rinku.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Tilak Varma", role: "Left Handed Batter", country: "India", basePrice: 1.0, imagePath: "tilak.jpg" },
  { set: "Set 2", category: "Batters", playerName: "David Warner", role: "Left Handed Batter", country: "Australia", basePrice: 2.0, imagePath: "warner.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Steve Smith", role: "Right Handed Batter", country: "Australia", basePrice: 2.0, imagePath: "smith.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Travis Head", role: "Left Handed Batter", country: "Australia", basePrice: 2.0, imagePath: "head.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Joe Root", role: "Right Handed Batter", country: "England", basePrice: 2.0, imagePath: "root.jpg" },
  { set: "Set 2", category: "Batters", playerName: "Harry Brook", role: "Right Handed Batter", country: "England", basePrice: 2.0, imagePath: "harry brook.jpg" },

  // Set 3 - All-rounders
  { set: "Set 3", category: "All-rounders", playerName: "Hardik Pandya", role: "Right Handed Batter / Right Arm Fast-Medium", country: "India", basePrice: 2.0, imagePath: "hardik.jpg" },
  { set: "Set 3", category: "All-rounders", playerName: "Kieron Pollard", role: "Right Handed Batter / Right Arm Medium", country: "West Indies", basePrice: 2.0, imagePath: "pollard.jpg" },
  { set: "Set 3", category: "All-rounders", playerName: "Andre Russell", role: "Right Handed Batter / Right Arm Fast", country: "West Indies", basePrice: 2.0, imagePath: "russel.jpg" },

  // Set 4 - Wicketkeepers
  { set: "Set 4", category: "Wicketkeepers", playerName: "MS Dhoni", role: "Right Handed Batter / Wicketkeeper", country: "India", basePrice: 2.0, imagePath: "dhoni.jpg" },
  { set: "Set 4", category: "Wicketkeepers", playerName: "Phil Salt", role: "Right Handed Batter / Wicketkeeper", country: "England", basePrice: 1.5, imagePath: "salt.webp" },

  // Set 5 - Fast Bowlers
  { set: "Set 5", category: "Fast Bowlers", playerName: "Jasprit Bumrah", role: "Right Arm Fast", country: "India", basePrice: 2.0, imagePath: "bumrah.jpg" },
  { set: "Set 5", category: "Fast Bowlers", playerName: "Lasith Malinga", role: "Right Arm Fast", country: "Sri Lanka", basePrice: 2.0, imagePath: "malinga.jpg" },
  { set: "Set 5", category: "Fast Bowlers", playerName: "Mohammed Shami", role: "Right Arm Fast-Medium", country: "India", basePrice: 2.0, imagePath: "shami.webp" },
  { set: "Set 5", category: "Fast Bowlers", playerName: "Pat Cummins", role: "Right Arm Fast", country: "Australia", basePrice: 2.0, imagePath: "pat cummins.jpg" },
  { set: "Set 5", category: "Fast Bowlers", playerName: "Mitchell Starc", role: "Left Arm Fast", country: "Australia", basePrice: 2.0, imagePath: "starc.jpg" },
  { set: "Set 5", category: "Fast Bowlers", playerName: "Josh Hazlewood", role: "Right Arm Fast-Medium", country: "Australia", basePrice: 2.0, imagePath: "hazlewood.jpg" },
  { set: "Set 5", category: "Fast Bowlers", playerName: "Trent Boult", role: "Left Arm Fast-Medium", country: "New Zealand", basePrice: 2.0, imagePath: "trent boult.jpg" },
  { set: "Set 5", category: "Fast Bowlers", playerName: "Jofra Archer", role: "Right Arm Fast", country: "England", basePrice: 2.0, imagePath: "archer.jpg" },

  // Set 6 - Spinners
  { set: "Set 6", category: "Spinners", playerName: "Kuldeep Yadav", role: "Left Arm Unorthodox Spin", country: "India", basePrice: 2.0, imagePath: "kuldeep.jpg" },
  { set: "Set 6", category: "Spinners", playerName: "Yuzvendra Chahal", role: "Right Arm Leg Spin", country: "India", basePrice: 2.0, imagePath: "yuzi.jpg" },
  { set: "Set 6", category: "Spinners", playerName: "Varun Chakravarthy", role: "Right Arm Off Spin", country: "India", basePrice: 1.0, imagePath: "varun.jpg" },
  { set: "Set 6", category: "Spinners", playerName: "Rashid Khan", role: "Right Arm Leg Spin", country: "Afghanistan", basePrice: 2.0, imagePath: "rashid khan.jpg" },
];

export default function RoomPage() {
  const { roomCode } = useParams();
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const [selectingFranchise, setSelectingFranchise] = useState(false);
  const [franchiseError, setFranchiseError] = useState("");
  const [franchiseSuccess, setFranchiseSuccess] = useState("");

  const [guestId] = useState(() =>
    localStorage.getItem("bidxi_guest_id")
  );

  // Start auction states
  const [startingAuction, setStartingAuction] = useState(false);
  const [startError, setStartError] = useState("");

  // Socket connection and room fetching
  useEffect(() => {
    let active = true;

    const socket = io(API_URL);

    socket.on("connect", () => {
      socket.emit("joinRoom", roomCode);
    });

    socket.on("roomUpdated", (updatedRoom) => {
      if (
        active &&
        updatedRoom?.roomCode === roomCode.toUpperCase()
      ) {
        setRoom(updatedRoom);
        setError("");
        setLoading(false);

        if (updatedRoom.status === "auction") {
          navigate(`/room/${roomCode}/auction`);
        }
      }
    });

    async function fetchRoom() {
      try {
        const response = await fetch(
          `${API_URL}/api/rooms/${roomCode}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Room not found.");
        }

        if (active) {
          setRoom(data.room);
          setError("");

          if (data.room.status === "auction") {
            navigate(`/room/${roomCode}/auction`);
          }
        }
      } catch (err) {
        if (active) {
          setError(
            err.message === "Failed to fetch"
              ? "Cannot connect to the server. Is the backend running?"
              : err.message
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchRoom();

    return () => {
      active = false;
      socket.disconnect();
    };
  }, [roomCode, navigate]);

  // Copy room code
  async function copyRoomCode() {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setError("Room code copy nahi hua. Code manually copy kar lo.");
    }
  }

  // Select franchise
  async function chooseFranchise(franchise) {
    setFranchiseError("");
    setFranchiseSuccess("");

    if (!guestId) {
      setFranchiseError(
        "Guest ID nahi mili. Home page se dobara join karo."
      );
      return;
    }

    setSelectingFranchise(true);

    try {
      const response = await fetch(
        `${API_URL}/api/rooms/${roomCode}/franchise`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            guestId,
            franchise,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Could not select franchise."
        );
      }

      setRoom(data.room);
      setFranchiseSuccess(`${franchise} selected successfully!`);
    } catch (err) {
      setFranchiseError(err.message);
    } finally {
      setSelectingFranchise(false);
    }
  }

  // Start auction
  async function startAuction() {
    if (!guestId) {
      setStartError("Guest ID not found. Please rejoin the room.");
      return;
    }

    setStartingAuction(true);
    setStartError("");

    try {
      const response = await fetch(
        `${API_URL}/api/rooms/${roomCode}/auction/start`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ guestId, players }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Could not start auction."
        );
      }

      if (data.room) {
        setRoom(data.room);
      }

      navigate(`/room/${roomCode}/auction`);
    } catch (err) {
      setStartError(err.message);
    } finally {
      setStartingAuction(false);
    }
  }

  // Loading screen
  if (loading) {
    return (
      <main className="lobby-page lobby-center">
        <LoaderCircle className="lobby-spinner" size={32} />
        <p>Opening your room...</p>
      </main>
    );
  }

  // Error screen
  if (error || !room) {
    return (
      <main className="lobby-page lobby-center">
        <h2>Room nahi mila.</h2>

        <p className="lobby-error">
          {error || "Invalid room code."}
        </p>

        <button
          className="lobby-primary"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={17} />
          Back home
        </button>
      </main>
    );
  }

  const participants = room.participants || [];
  const players =
    room.players && room.players.length > 0
      ? room.players
      : DEFAULT_PLAYERS;

  const franchises = [
    { code: "CSK", name: "Chennai Super Kings", color: "#F5C542" },
    { code: "DC", name: "Delhi Capitals", color: "#5B9BFF" },
    { code: "GT", name: "Gujarat Titans", color: "#8FA3B8" },
    { code: "KKR", name: "Kolkata Knight Riders", color: "#A78BFA" },
    { code: "LSG", name: "Lucknow Super Giants", color: "#55C9D8" },
    { code: "MI", name: "Mumbai Indians", color: "#5799FF" },
    { code: "PBKS", name: "Punjab Kings", color: "#F87171" },
    { code: "RR", name: "Rajasthan Royals", color: "#F472B6" },
    { code: "RCB", name: "Royal Challengers Bengaluru", color: "#FB7185" },
    { code: "SRH", name: "Sunrisers Hyderabad", color: "#FB923C" },
  ];

  const currentParticipant = participants.find(
    (participant) => participant.guestId === guestId
  );

  const isRoomCreator = room.hostId === guestId;

  const selectedFranchises = participants
    .filter((participant) => participant.franchise)
    .map((participant) => participant.franchise);

  const allFranchisesSelected =
    participants.length > 0 &&
    participants.every((participant) => participant.franchise);

  const canStartAuction =
    isRoomCreator &&
    room.status === "waiting" &&
    players.length > 0 &&
    allFranchisesSelected;

  // Group players by set
  const setSummary = players.reduce((summary, player) => {
    if (player.set) {
      summary[player.set] = (summary[player.set] || 0) + 1;
    }

    return summary;
  }, {});

  return (
    <main className="lobby-page">
      <header className="lobby-navbar">
        <button
          className="lobby-brand"
          onClick={() => navigate("/")}
        >
          <span className="lobby-brand-icon">B</span>
          BidXI<span className="lobby-brand-dot">.</span>
        </button>

        <span className="lobby-status">
          <span className="lobby-live-dot" />
          WAITING LOBBY
        </span>
      </header>

      <section className="lobby-content">
        <p className="lobby-eyebrow">YOUR AUCTION STARTS HERE</p>

        <h1>{room.roomName || "IPL Mega Auction"}</h1>

        <p className="lobby-subtitle">
          Invite your friends. Pick your franchises. Own the auction.
        </p>

        {/* Room code */}
        <section className="lobby-code-card">
          <div>
            <p className="lobby-label">YOUR ROOM CODE</p>

            <div className="lobby-room-code">
              {room.roomCode || roomCode}
            </div>

            <p className="lobby-hint">
              Share this code with your friends to join.
            </p>
          </div>

          <button
            className="lobby-copy-button"
            onClick={copyRoomCode}
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? "Copied!" : "Copy code"}
          </button>
        </section>

        {/* Predefined player pool */}
        <section className="lobby-panel">
          <div className="lobby-panel-heading">
            <div>
              <h2>Auction player pool</h2>
              <p>Default IPL auction roster for this room</p>
            </div>

            <span className="lobby-count">
              {players.length} players
            </span>
          </div>

          <div className="lobby-participants">
            {Object.entries(setSummary).map(([set, count]) => {
              const setPlayers = players.filter(
                (player) => player.set === set
              );
              const category = setPlayers[0]?.category;

              return (
                <div
                  key={set}
                  style={{ marginBottom: "24px" }}
                >
                  <div className="lobby-setting-row">
                    <strong>
                      {set}
                      {category ? ` · ${category}` : ""}
                    </strong>
                    <span>{count} players</span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(220px, 1fr))",
                      gap: "12px",
                      marginTop: "12px",
                    }}
                  >
                    {setPlayers.map((player) => (
                      <div
                        key={player._id || player.playerName}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "12px",
                          borderRadius: "12px",
                          background: "rgba(255,255,255,0.05)",
                        }}
                      >
                        <img
                          src={`/players/${encodeURIComponent(
                            player.imagePath || ""
                          )}`}
                          alt={player.playerName}
                          style={{
                            width: "58px",
                            height: "65px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                          onError={(e) => {
                            e.currentTarget.style.visibility = "hidden";
                          }}
                        />

                        <div style={{ minWidth: 0 }}>
                          <strong>{player.playerName}</strong>

                          <p
                            style={{
                              margin: "4px 0",
                              fontSize: "12px",
                            }}
                          >
                            {player.role}
                          </p>

                          <p
                            style={{
                              margin: 0,
                              fontSize: "12px",
                            }}
                          >
                            {player.country} · ₹
                            {Number(player.basePrice).toFixed(2)} Cr
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Franchise selection */}
        <section className="lobby-panel franchise-panel">
          <div className="lobby-panel-heading">
            <div>
              <h2>Choose your franchise</h2>
              <p>
                Every franchise can belong to only one participant.
              </p>
            </div>

            <span className="lobby-count">
              {selectedFranchises.length}/10 selected
            </span>
          </div>

          {currentParticipant?.franchise && (
            <div className="franchise-selected-banner">
              <CheckCircle2 size={18} />
              You're representing {currentParticipant.franchise}
            </div>
          )}

          <div className="franchise-grid">
            {franchises.map((franchise) => {
              const owner = participants.find(
                (participant) =>
                  participant.franchise === franchise.code
              );

              const isMine = owner?.guestId === guestId;
              const isTaken = Boolean(owner);

              const isDisabled =
                selectingFranchise ||
                (isTaken && !isMine) ||
                room.status !== "waiting";

              return (
                <button
                  key={franchise.code}
                  type="button"
                  className={`franchise-card ${
                    isMine ? "is-mine" : ""
                  } ${isTaken && !isMine ? "is-taken" : ""}`}
                  style={{
                    "--franchise-color": franchise.color,
                  }}
                  disabled={isDisabled}
                  onClick={() => chooseFranchise(franchise.code)}
                >
                  <span className="franchise-code">
                    {franchise.code}
                  </span>

                  <strong>{franchise.name}</strong>

                  {isMine ? (
                    <span className="franchise-state">
                      <CheckCircle2 size={14} />
                      YOUR TEAM
                    </span>
                  ) : isTaken ? (
                    <span className="franchise-state">
                      <LockKeyhole size={13} />
                      {owner.displayName}
                    </span>
                  ) : (
                    <span className="franchise-state">
                      AVAILABLE
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {franchiseError && (
            <p className="lobby-error">{franchiseError}</p>
          )}

          {franchiseSuccess && (
            <p className="franchise-success">
              {franchiseSuccess}
            </p>
          )}
        </section>

        {/* Participants and settings */}
        <div className="lobby-grid">
          <section className="lobby-panel">
            <div className="lobby-panel-heading">
              <div>
                <h2>Players in the room</h2>
                <p>Everyone joining your auction</p>
              </div>

              <span className="lobby-count">
                <Users size={15} />
                {participants.length}/{room.maxTeams}
              </span>
            </div>

            <div className="lobby-participants">
              {participants.map((participant, index) => (
                <div
                  className="lobby-participant"
                  key={participant.guestId || index}
                >
                  <div className="lobby-avatar">
                    {(participant.displayName || "?")
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div className="lobby-player-info">
                    <strong>{participant.displayName}</strong>

                    <span>
                      {participant.isHost
                        ? "Room host"
                        : "Participant"}
                    </span>
                  </div>

                  {participant.isHost && (
                    <span className="lobby-host-badge">
                      <ShieldCheck size={13} />
                      HOST
                    </span>
                  )}
                </div>
              ))}

              {participants.length < room.maxTeams && (
                <div className="lobby-empty-slot">
                  <Users size={17} />
                  Waiting for more players...
                </div>
              )}
            </div>
          </section>

          <aside className="lobby-panel lobby-settings">
            <h2>Room settings</h2>
            <p>Your auction rules</p>

            <div className="lobby-setting-row">
              <span>Team slots</span>
              <strong>{room.maxTeams} teams</strong>
            </div>

            <div className="lobby-setting-row">
              <span>Team purse</span>
              <strong>
                ₹{room.settings?.purse ?? 120} Cr
              </strong>
            </div>

            <div className="lobby-setting-row">
              <span>Squad size</span>
              <strong>
                {room.settings?.squadSize ?? 18} players
              </strong>
            </div>

            <div className="lobby-setting-row">
              <span>Bid timer</span>
              <strong>
                {room.settings?.bidTimer ?? 30} sec
              </strong>
            </div>

            <div className="lobby-waiting-note">
              <span className="lobby-live-dot" />
              Auction hasn't started yet
            </div>
          </aside>
        </div>

        {/* Start Auction - Only room creator */}
        {isRoomCreator && room.status === "waiting" && (
          <section
            className="lobby-panel"
            style={{ textAlign: "center" }}
          >
            <h2>Ready to start the auction?</h2>

            <p>
              Make sure all participants have selected their
              franchises.
            </p>

            <button
              className="lobby-primary"
              onClick={startAuction}
              disabled={!canStartAuction || startingAuction}
              style={{
                margin: "20px auto 0",
                minWidth: "220px",
                justifyContent: "center",
              }}
            >
              {startingAuction ? (
                <>
                  <LoaderCircle
                    size={17}
                    className="lobby-spinner"
                  />
                  Starting Auction...
                </>
              ) : (
                <>
                  <ShieldCheck size={17} />
                  START AUCTION
                </>
              )}
            </button>

            {!canStartAuction && (
              <p className="lobby-hint">
                {!allFranchisesSelected
                  ? "Every participant must select a franchise."
                  : "Auction is not ready yet."}
              </p>
            )}

            {startError && (
              <p className="lobby-error">
                {startError}
              </p>
            )}
          </section>
        )}

        <div className="lobby-bottom-note">
          <span className="lobby-live-dot" />

          <span>
            You're in the lobby. Waiting for the auction to begin.
          </span>
        </div>
      </section>
    </main>
  );
}