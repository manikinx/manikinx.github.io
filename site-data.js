window.SITE_DATA = {
  "name": "Vaibhav Dhabarde",
  "initials": "VD",
  "tagline": "A Game Developer should never be Engine Biased.",
  "chips": [
    "Game Developer"
  ],
  "about": "I’m a game developer who works with Unreal Engine and Unity. I build 3D environments, multiplayer systems and engine-level tools, including my own plugins, and I’ve worked on real-time graphics for live tournament broadcasts. I’m now learning game design, so I can think about the whole player experience and not only the code behind it.",
  "education": {
    "title": "BCA in Game Development",
    "sub": "Ajeenkya DY Patil University"
  },
  "looking": "Game Developer and Game Designer roles",
  "learning": "Game design",
  "skills": [
    {
      "g": "Engine and Tools",
      "items": [
        "Unreal Engine",
        "Unity",
        "Git"
      ]
    },
    {
      "g": "Programming",
      "items": [
        "C++",
        "Python",
        "C#",
        "Java"
      ]
    },
    {
      "g": "Specialities",
      "items": [
        "Multiplayer",
        "Virtual Production",
        "AR/VR",
        "Optimization",
        "Game AI"
      ]
    },
    {
      "g": "Learning",
      "items": [
        "Game design",
        "Player Experience"
      ]
    },
    {
      "g": "Environments",
      "items": [
        "3D Environments",
        "Level Building",
        "Lighting",
        "Landscapes",
        "Foliage and Props",
        "Real-Time Worlds"
      ]
    },
    {
      "g": "Soft Skills",
      "items": [
        "Esports Event Management",
        "Community Engagement",
        "Team Collaboration",
        "Problem-Solving",
        "Communication",
        "Adaptability",
        "Self-Directed Learning"
      ]
    }
  ],
  "projects": [
    {
      "id": "esports-stage",
      "type": "Environment",
      "name": "Noctheim – Home of Night",
      "summary": "Noctheim is a fantasy night environment created in Unreal Engine. Lantern-lit stone paths lead through pine forests, past a solemn tombstone and up to an old windmill tower beneath a starry sky. The goal was to build a quiet, mysterious world where warm light guides the eye against the cool blues of night.",
      "details": "",
      "built": [
        "Unreal Engine"
      ],
      "skillsUsed": [
        "Lighting"
      ],
      "highlights": "",
      "download": "",
      "docs": "",
      "model": "",
      "scale": "",
      "downloadUrl": "",
      "media": [
        {
          "file": "",
          "link": "https://youtu.be/BX7LmuwB2rs?si=YAt-CTMfAHFTeL_p",
          "caption": ""
        },
        {
          "file": "assets/media/screenshot-2026-12-29-000608.jpg",
          "link": "",
          "caption": ""
        },
        {
          "file": "assets/media/screenshot-2026-12-29-000717.jpg",
          "link": "",
          "caption": ""
        },
        {
          "file": "assets/media/screenshot-2026-12-29-000742.jpg",
          "link": "",
          "caption": ""
        },
        {
          "file": "assets/media/screenshot-2026-12-29-000820.jpg",
          "link": "",
          "caption": ""
        }
      ]
    },
    {
      "type": "Plugin",
      "name": "Universal Multiplayer Plugin (UMP)",
      "summary": "A beta plugin for Unreal Engine 5.4 that brings multiplayer setup into one editor window, with its own voice relay for dedicated servers.",
      "details": "Universal Multiplayer Plugin (UMP) is an Unreal Engine 5.4 plugin, currently in beta, that brings multiplayer setup into a single editor window. I developed it to reduce the repetitive work at the start of multiplayer projects, such as session management, menus and player communication, and to give developers a dependable foundation to build upon.\n\nThe plugin supports Listen, Dedicated and LAN servers, with Steam or Epic Online Services. Dedicated servers can be reached through matchmaking or Direct IP. It also provides lobby text chat, voice chat, name and PIN registration for Direct IP servers, and example maps and menus.\n\nDevelopers select the server type, online service, session settings and communication features, then apply them. UMP backs up the engine configuration before writing the required settings, leaving the project ready to be packaged and tested.\n\nThe plugin is built as two modules: a runtime module for the game and an editor module for the setup tool. Settings chosen in the editor are read at runtime, with dedicated systems handling sessions, chat, voice and registration.\n\nAs Direct IP servers cannot rely on Steam or Epic voice services, I built UMP Voice, a custom voice relay. Each client compresses audio using Opus through the engine's voice module, while the dedicated server validates the packets and forwards them to other players.\n\nUMP works with both C++ and Blueprint projects on Windows. Its source code is accessible, allowing developers to integrate their own menus, maps, characters and voice providers.",
      "built": [
        "Unreal Engine 5.4",
        "C++",
        "Blueprints"
      ],
      "skillsUsed": [
        "Multiplayer Programming",
        "Network Programming",
        "Dedicated Servers",
        "Voice Communication",
        "Custom Tool Development"
      ],
      "highlights": "Unified setup: Server type, online service, session rules and communication features are configured from one editor window, reducing the need to edit engine configuration files by hand.\n\nCustom voice relay: UMP Voice was developed for dedicated servers. It carries compressed voice over the existing game connection, with no dependence on Steam or Epic services and no additional port.\n\nFlexible connectivity: One plugin covers Listen, Dedicated and LAN setups, with Steam or Epic Online Services, as well as matchmaking or Direct IP for dedicated servers.\n\nSafe configuration: The engine configuration file is backed up before settings are applied, and setup rules are checked to catch invalid combinations.\n\nReliable session discovery: Build ID filtering ensures that players see only sessions created by the same version of the game.\n\nBuilt to extend: Separate runtime and editor modules, commented source code and support for custom voice providers allow developers to adapt the plugin to their own projects.",
      "media": [
        {
          "file": "assets/media/1-full-window.jpg",
          "link": "",
          "caption": "Unified setup panel"
        },
        {
          "file": "assets/media/2-eos-fields.jpg",
          "link": "",
          "caption": "Epic Online Services setup"
        },
        {
          "file": "assets/media/3-match-type.jpg",
          "link": "",
          "caption": "Match type options"
        },
        {
          "file": "assets/media/4-voice-provider.jpg",
          "link": "",
          "caption": "Voice providers, including UMP Voice"
        },
        {
          "file": "assets/media/5-advanced.jpg",
          "link": "",
          "caption": "Advanced session settings"
        },
        {
          "file": "assets/media/6-dedicated-connection.jpg",
          "link": "",
          "caption": "Dedicated server connection"
        },
        {
          "file": "assets/media/7-direct-ip.jpg",
          "link": "",
          "caption": "Direct IP configuration"
        }
      ],
      "link": "https://github.com/manikinx/Universal-Multiplayer-Plugin",
      "linkLabel": "View on GitHub",
      "download": "",
      "downloadUrl": "",
      "docs": "## Introduction\n \nVersion 1.0.0 (beta) · Unreal Engine 5.4 · Windows (Win64) · C++ and Blueprint projects\n \nEvery multiplayer game starts with the same work: create a session, let others find it, join it, show a menu, add chat, add voice. UMP does this once, from one editor window. You tick what you need, press Apply Settings, and get a tested starting point.\n \nUMP is a foundation, not a finished game. It does not take over your networking. If you need something unusual, open the source (there is an Open Core Code button in the window) and change it.\n \nCopyright (c) 2026 Vaibhav Dhabarde. All rights reserved. Free to use in your own games, commercial or not. You may not resell or redistribute the plugin, or modified copies of it, as a product on its own. See LICENSE and NOTICE.md.\n \n## What you get\n \n- One editor window (Tools menu) that configures everything and writes the engine settings for you, with a backup of your file first.\n- Listen servers on Steam, EOS (Epic Online Services) and LAN: create a session, find it, join it.\n- Dedicated servers, connected by Direct IP (no online service needed) or via matchmaking (Steam or EOS).\n- A unified menu that shows only the buttons you chose in the window.\n- Text chat in the lobby.\n- Voice chat: Steam, LAN and EOS voice, plus UMP Voice, the plugin's own voice relay for dedicated servers.\n- Registration for Direct IP servers: a small name and 4-digit PIN login, saved on the server.\n- A Build ID filter, so a game only sees sessions made by the same build, even on the shared Steam test App ID.\n- Example content: a menu map, a lobby map, and the widgets (menu, chat, registration).\n \n## Status: what works and what does not\n \nThis table is based only on what was actually run. Nothing is called \"working\" unless it was seen working.\n \n• Editor window and saved settings: Tested | Settings survive closing and reopening the editor\n• Apply Settings: Tested | Packaged Steam, EOS and Direct IP runs after Apply\n• Listen server on Steam: Tested | Packaged build, two PCs, two accounts\n• Max Players, Build ID filter: Tested | A third machine was blocked at the limit; other builds hidden\n• LAN, and Listen + LAN: Tested | Several machines, including with Steam closed\n• EOS login, host, find, join: Tested | Packaged build, two PCs, two Epic accounts\n• Text chat (Steam, EOS, LAN): Tested | Messages seen on both machines\n• Voice on Steam, LAN, EOS: Tested | Heard on two machines\n• Dedicated server by Direct IP: Tested | Packaged clients connected to an Packaged server on the different Wi-Fi\n• Direct IP registration (name and PIN): Tested | Register, login and unlock with two clients, checked in the server log\n• UMP Voice on Direct IP: Tested | Voice packets verified in the logs from sender to server to listener, and voice heard on the second machine\n• Dedicated server via matchmaking (Steam or EOS): Tested | Packaged server built from source, found and joined through Steam or EOS, voice heard\n• Voice on matchmaking dedicated servers: Tested | voice heard\n \n## Requirements\n \n- Unreal Engine 5.4 (other versions are not supported).\n- Windows 64-bit. Mac, Linux, consoles and mobile are out of scope.\n- For the source version: a C++ project and Visual Studio 2022 with the \"Game development with C++\" workload.\n- For Steam: the Steam client running, and a Steam App ID (480 is Valve's shared test ID).\n- For EOS: a free Epic Developer Portal account and a product set up as described in the \"Setup for each mode\" page.\n- Engine plugins: Online Subsystem, Online Subsystem Steam, Online Subsystem EOS and EOS Voice Chat. They ship with Unreal Engine, and UMP enables them for you.\n \n## Install\n \nThere are two downloads. Use the one that matches your project.\n \nA. Source version (C++ projects)\n \n1. Close the Unreal Editor.\n2. Copy the Multiplayer folder into your project's Plugins folder (create Plugins if it does not exist), so you have YourProject/Plugins/Multiplayer/Multiplayer.uplugin.\n3. Right-click your .uproject file and choose Generate Visual Studio project files.\n4. Open the .sln file and build (Development Editor, Win64).\n5. Open the project. In Edit, Plugins, search \"Universal Multiplayer\" and check it is enabled. Restart if asked.\n \nB. Prebuilt version (Blueprint-only projects)\n \n1. Close the Unreal Editor.\n2. Copy the Multiplayer folder from the prebuilt zip into YourProject/Plugins/.\n3. Open the project. It must be Unreal Engine 5.4.\n \nCheck that it worked\n \n- Tools, Universal Multiplayer Plugin opens the plugin window.\n- In the Content Browser, open Settings and tick Show Plugin Content. You will see the plugin's example maps and widgets.\n \n## The plugin window, explained\n \nOpen it from Tools, Universal Multiplayer Plugin.\n \nImportant: ticking or typing in the window saves immediately to Config/DefaultMultiplayer.ini in your project. Apply Settings is a separate step that writes the engine's online settings into Config/DefaultEngine.ini. After changing the window, press Apply, then repackage, because a packaged build carries the settings from the moment you packaged.\n \nServer Type (you can tick more than one)\n \n• Listen Server: One player hosts and plays. Others find and join. Needs Steam, EOS or LAN.\n• Dedicated Server: A separate program with no player. Players connect by Direct IP or via matchmaking.\n• LAN: Hosting and joining on the local network only.\n \nOnline Service (one at a time for now)\n \n• Steam and Steam App ID: Use Steam. 480 is Valve's shared test ID (other developers' sessions share it, which the Build ID filter handles).\n• EOS (Epic Online Services): Use EOS. When ticked, extra fields appear: Product ID, Sandbox ID, Deployment ID, Client ID, Client Secret, and an Artifact name. Get them from the Epic Developer Portal.\n \nSteam and EOS together is refused by Apply Settings (cross-play is on the roadmap). Choosing EOS turns Steam off, and choosing Steam turns EOS off.\n \nSession Settings\n \n• Max Players: Number of public slots in the session.\n• Match Type: A label (FreeForAll, TeamDeathmatch, BattleRoyale, CaptureTheFlag, Custom). Joining finds a session with the same label.\n• Session Name: A display name stored in the session as MPSessionName.\n• Lobby Path: The map players travel to after hosting or joining. Default: /Multiplayer/Map/UMP_Lobby_Map (the plugin's example lobby). The plugin adds ?listen for you.\n \nDedicated Server Settings\n \n• Connection: Via Matchmaking (the server registers with Steam or EOS and players search for it) or Direct IP (players connect to an address; no online service).\n• Server IP and Port: Used by Direct IP. Default port 7777.\n \nThere is no server password. See the \"Using your own menu, map, character or voice service\" page for how to add your own protection.\n \nCommunication\n \n• Text Chat: Turns the lobby chat on or off.\n• Voice Chat: Turns voice on or off.\n• Voice Provider: Automatic (Steam, LAN or EOS voice; on Direct IP it uses UMP Voice), UMP Voice (the plugin's own relay, for dedicated servers), or Custom (your own provider class).\n \nAdvanced\n \n• Allow Join In Progress, Allow Invites: Passed to the session.\n• Use Presence, Use Lobbies: Steam and EOS Listen servers need both ON. If you untick them, the plugin keeps them ON and writes a warning in the log.\n• Max Search Results: Upper limit for a search.\n• Build Unique ID: A number that is stored in every session so a build only sees its own sessions. Generated for you. Regenerate makes a new one. Every machine must run a build with the same ID.\n \nTwo more buttons: Open Core Code opens the plugin's main source file, and Apply Settings writes the engine settings. A status line at the bottom reports what happened.\n \nWhat Apply Settings checks\n \n- At least one server type must be ticked.\n- A Listen server needs Steam, EOS or LAN.\n- A dedicated server via matchmaking needs Steam or EOS. Direct IP needs neither.\n- Steam and EOS together is refused.\n- EOS needs all its portal values filled in.\n- Direct IP with no service turns both services off and uses the engine's normal IP connection.\n \nIt makes a backup first (DefaultEngine.ini.mpbackup) and edits only the lines it needs.\n \n## Quick start with the example maps\n \nThe plugin ships with a small example so you can see it work before building your own menu.\n \nWhat is included (visible with Show Plugin Content):\n \n• UMP_Menu_Map: An empty map that shows the menu widget.\n• UMP_Lobby_Map: The lobby that players travel to.\n• WBP_Main_menu: The menu. It shows the buttons that match your window settings (Host, Join, and so on).\n• WBP_MPChat: The lobby chat box.\n• WBP_MPRegistration: The Direct IP register and login window.\n• BP_LOBBY_GAME_MOD: The lobby game mode (uses MP_PlayerController).\n \nSteps\n \n1. Open the plugin window, choose your mode, and press Apply Settings (see the \"Setup for each mode\" page).\n2. In Project Settings, Maps and Modes, set Game Default Map to UMP_Menu_Map.\n3. In Project Settings, Packaging, add both UMP_Menu_Map and UMP_Lobby_Map to List of maps to include in a packaged build. (If a map is not listed, it can be missing from the packaged game.)\n4. Package the project and test with two machines (the \"Package and test (important)\" page).\n \nThe example lobby is empty on purpose, and its pawn is a plain DefaultPawn. Open BP_LOBBY_GAME_MOD and set Default Pawn Class to your own character. See the \"Using your own menu, map, character or voice service\" page.\n \n## Setup for each mode\n \nSteam and EOS sessions do not work inside the editor. Always test in a packaged build.\n \nListen server on Steam\n \n1. Window: tick Listen Server and Steam. Set the Steam App ID.\n2. Press Apply Settings, then package.\n3. Run the same package on two PCs, each logged into a different Steam account, with Steam open.\n4. One PC presses Host, the other presses Join.\n5. Both PCs must use the same Steam download region.\n \nListen server on EOS (Epic Online Services)\n \nSet up the Epic Developer Portal first:\n \n• Organization and Product: Create them. The product gives you the Product ID, Sandbox ID and Deployment ID.\n• Agreements: Accept the EOS Standard Services and Epic Account Services agreements.\n• Client policy: Use Peer2Peer for player-hosted games (it requires a logged-in user). Enable voice and allow lobby conferences if you want voice.\n• Client: Create a client with that policy. It gives you the Client ID and Client Secret.\n• Application (Epic Account Services): Create it. Turn on the permissions Basic Profile, Online Presence and Friends, and link your client.\n• Team: Add every Epic account you test with as a team member of the organization, or login fails (\"Application Access Is Restricted\").\n \nThen:\n \n1. Window: tick Listen Server and EOS, and fill in all the EOS fields.\n2. Press Apply Settings, then package.\n3. Each player logs in with their Epic account (a login window opens). The menu says \"EOS login is not finished yet\" until login completes, then Host and Join work.\n \nLAN\n \n1. Window: tick LAN (alone, or with Listen).\n2. Apply, package, and run on machines in the same network. Steam can be closed.\n \nDedicated server, Direct IP\n \nNo online service. Players connect to an address.\n \n1. Window: tick Dedicated Server, untick Steam and EOS. Set Connection to Direct IP, and fill in Server IP and Port.\n2. Find the server PC's address with ipconfig (the IPv4 address of your network adapter). A private address (like 192.168.x.x) works only on the same network. For other networks you need port forwarding, a virtual network tool, or a cloud server.\n3. Allow the server through the firewall (UDP port 7777).\n4. Press Apply Settings and package the clients.\n5. Start the server (see below), then start the clients and press Play.\n \nStarting a server for testing. A packaged dedicated server needs an engine built from source (not covered here). For testing you can run the editor as a server:\n \n\"C:\\Program Files\\Epic Games\\UE_5.4\\Engine\\Binaries\\Win64\\UnrealEditor.exe\" \"C:\\Path\\To\\YourProject.uproject\" /Multiplayer/Map/UMP_Lobby_Map -server -game -log\n \nAn editor-hosted server and a packaged client disagree about the network checksum of some assets. For testing only, start the client with:\n \nYourGame.exe -log -ExecCmds=\"net.IgnoreNetworkChecksumMismatch 1\"\n \nNever ship this. A packaged server does not need it.\n \nDedicated server, via matchmaking (Steam or EOS)\n \nThe server registers a session with Steam or EOS, and the Play button searches for it and joins. The code is in the plugin, but it needs a packaged dedicated server to run. Things you will need:\n \n- A server Target file (YourProjectServer.Target.cs) and an engine built from source.\n- Steam: the server settings Valve's documentation asks for.\n- EOS: a separate client with the TrustedServer policy for the server, with its own secret that stays on the server and never goes into a player build.\n \n## Chat and voice\n \nText chat\n \n- Press T in the lobby to type, and Enter to send. Messages are limited to 200 characters.\n- Messages go from the sender to the server, which sends them to every player. The sender name is the player's name (Steam name, Epic name, or the registered name on Direct IP).\n- The example lobby's level Blueprint creates the chat widget and binds T to Focus Chat Input. If you build your own lobby, do the same (see the \"Using your own menu, map, character or voice service\" page).\n \nVoice chat\n \n- Hold V to talk (push to talk). The example lobby's level Blueprint binds V to Push To Talk Pressed and Released on the player controller's voice component. Open mic is available with SetVoiceMode on that component.\n- Tick Voice Chat in the window and press Apply.\n \n• Listen or LAN server on Steam or LAN: The engine's built-in voice\n• Listen server on EOS: EOS voice (needs voice enabled in the portal)\n• Dedicated server by Direct IP: UMP Voice (automatic)\n• Dedicated server via matchmaking, provider Automatic: Steam or EOS voice ( EOS server voice may need extra setup)\n• Any dedicated server, provider UMP Voice: UMP Voice (matchmaking part tested)\n• Provider Custom: Your own class\n \nUMP Voice\n \nUMP Voice is the plugin's own voice relay. The dedicated server is the voice server: players' voice travels on the game connection they already have, so it needs no Steam, no EOS, no session and no extra port.\n \n- The microphone is captured and compressed (Opus, from the engine's voice module) on each client, and sent as small packets to the server. The server checks them (registered players only, size and rate limits) and forwards them to the other players, where they are decoded and played.\n- Everyone on the server hears everyone. There are no channels yet.\n- It needs [Voice] bEnabled=True, which Apply Settings writes for you.\n- It was tested with voice heard between two clients on a local network. .\n \n## Direct IP registration (name and PIN)\n \nOn a dedicated server with Direct IP, there is no Steam or EOS account, so the server needs its own way to know who a player is. The plugin includes a small login system. It is demo-level security (see the \"Known limits and security notes\" page).\n \nWhat the player sees\n \n1. The player presses Play and connects. They cannot move, chat or talk yet.\n2. If a saved login exists on their PC, it is used silently. Otherwise the registration window opens.\n3. They type a name (3 to 16 letters, numbers or _, not case sensitive). While typing, the window says whether the name is free.\n4. Register (name and a 4-digit PIN) or Login (name and PIN). After success the window closes and movement, chat and voice unlock.\n5. Next time, the saved login on that PC signs them in without a window. On a new PC they use Login with the PIN.\n \nRules the server enforces\n \n- Wrong PIN: 3 tries, then the account is locked for 5 minutes. Change this in the plugin's settings (PinMaxAttempts, PinLockoutMinutes, under Project Settings, Plugins).\n- One login per account at a time.\n- At most 3 registrations per connection, and 500 accounts in total.\n- Unregistered players cannot chat, talk or move. The movement lock works automatically if the player's pawn is a Character. For another kind of pawn, check RegistrationComponent->IsRegistered() on the player controller and block your own movement until it is true.\n \nFor the server owner\n \n- Accounts are stored on the server in Saved/MP_Accounts.json (names, hashed PINs, login tokens). Never share or commit this file.\n- Type these in the server's console window: mp.ListAccounts lists accounts, and mp.ResetAccount <name> deletes one so the name is free again.\n \nAdd the window to your lobby: create WBP_MPRegistration (or use the plugin's), and in your lobby level Blueprint use Create Widget then Add to Viewport. It stays hidden by itself and only opens when the server asks for registration.\n \n## Package and test (important)\n \n1. Package your project (Windows, Development).\n2. Copy the same package to every test machine. A stale package looks exactly like a networking bug.\n3. All machines need the same plugin settings and the same Build Unique ID.\n4. Run the game with -log so you can read logs if something fails.\n5. Test the full path: host, join, chat, voice.\n \nWhere the logs are: %LOCALAPPDATA%\\<YourGame>\\Saved\\Logs\\. Useful words to search for:\n \n• Find sessions:: How many sessions were found, and how many belong to this build\n• LogMPRegistration: Registration steps (Direct IP)\n• LogMPVoiceRelay: Whether the server voice relay is active\n• LogMPDirectVoice: UMP Voice: microphone found, microphone on or off, packets sent and received every 5 seconds\n• LogMPDedicated: Dedicated server connection and matchmaking\n \n## Using your own menu, map, character or voice service\n \nYour own menu and lobby\n \n- Menu: make a widget Blueprint whose parent is MP_MainMenu. Add buttons named exactly HostButton, JoinButton, and optionally PlayButton, OnlineButton, LANButton, each with Is Variable ticked. Create it in a level Blueprint, and call Setup From Settings. The window's ticks decide which buttons are shown.\n- Lobby: use a game mode whose Player Controller Class is MP_PlayerController (it holds the chat, voice, registration and voice-relay components). Create the chat widget (parent MP_ChatWidget, with a Scroll Box named ChatScrollBox and a Text Box named ChatInput), bind T to Focus Chat Input and V to Push To Talk Pressed and Released on the controller's voice component. For Direct IP, add the registration widget (parent MP_RegistrationWidget, with NameInput, PinInput, optional ConfirmPinInput, StatusText, RegisterButton, LoginButton).\n- If you already have your own player controller, add the components to it instead: MP_ChatComponent, MP_VoiceComponent, MP_RegistrationComponent and MP_VoiceRelayComponent.\n- Set Lobby Path in the window to your own map.\n \nYour own character\n \nThe plugin never depends on a pawn. In your lobby game mode, set Default Pawn Class to your character. The only pawn-related feature is the registration movement freeze on Direct IP, which needs a Character (see the \"Direct IP registration (name and PIN)\" page).\n \nYour own voice service\n \n1. Make a class that extends UMP_VoiceProviderBase (C++ or Blueprint) and implement Initialize Voice, Join Channel, Leave Channel, Set Muted and Shutdown Voice with your service's SDK (Vivox, Agora, Photon Voice, and so on).\n2. In the window, set Voice Provider to Custom, and select your class.\n3. Push to talk and open mic then work with your provider.\n \nServer protection\n \nThe plugin has no server password. If your game needs to keep strangers out, add your own check. For example, add an option to the address (the code comment in MP_Dedicated_Subsystem.cpp, ConnectDirectIP, shows where) and check it in your game mode's PreLogin. You can also replace the account check inside UMP_RegistrationComponent with your own login service.\n \nCustomizing the plugin\n \nPress Open Core Code in the window, or open the source in Plugins/Multiplayer/Source. Everything is documented with comments. To change how a dedicated server registers or is found, edit MP_Dedicated_Subsystem only.\n \n## Troubleshooting\n \n• Join finds nothing: Both machines must run the same package (same Build ID). On Steam, both must use the same download region, and Steam must be open. On EOS, check that both accounts are team members in the portal. Look for Find sessions: in the log.\n• Steam search shows other people's games: App ID 480 is shared by every developer. The Build ID filter hides the other games. If your own game is missing from the list, copy the same package to both machines, and check the Find sessions: log line.\n• \"EOS login is not finished yet\": Wait for the login to complete, then press Host or Join.\n• EOS login errors: invalid_client: wrong Client ID or Secret. \"Client not associated with an application\": link the client in the Epic Account Services application. \"Not authorized to request scope\": turn on Basic Profile, Online Presence and Friends. \"Application Access Is Restricted\": add the account to your organization's team.\n• Apply Settings refuses: Read the status line at the bottom of the window. It says which rule was broken.\n• Chat box does not appear: The lobby game mode's Player Controller Class is not MP_PlayerController, or the chat widget was not created in the lobby.\n• Registration window does not appear: It only appears on a Direct IP dedicated server. Check the server log for Registration required (LogMPRegistration). The lobby needs MP_PlayerController and the registration widget.\n• No voice: Check LogMPDirectVoice or the voice lines. microphone MISSING: check Windows sound settings and privacy settings for the microphone. Packets sent on one client but none received on the other: look at the server log for Voice relay is active. Voice Chat must be ticked on the server as well.\n• Client returns to the menu after 3 seconds (editor-hosted server): Network checksum mismatch. Use the test-only setting in the \"Setup for each mode\" page.\n• Map missing in the packaged game: Add the maps to the packaging list (the \"Quick start with the example maps\" page).\n• Plugin window will not open: Check that the plugin is enabled in Edit, Plugins, and that the editor module built.\n \n## Known limits and security notes\n \n- Registration is demo-level: a 4-digit PIN, stored as a salted hash, with 3 tries. The Direct IP connection is not encrypted by default. For a real game, turn on Unreal's packet encryption and use a proper login service.\n- No server password (left for developers, see the \"Using your own menu, map, character or voice service\" page).\n- Secrets: the EOS Client Secret is stored as plain text in your project's ini files. Never commit Config/DefaultEngine.ini or Config/DefaultMultiplayer.ini to a public repository. If a secret was ever shared, regenerate it in the portal.\n- UMP Voice has no channels: everyone on the server hears everyone, and there is no mute or kick.\n- The movement freeze during registration works only for Character pawns.\n- Steam and EOS cannot be ticked together yet.\n- The checksum setting for editor-hosted servers is for testing only and must never ship.\n- A crashed client may show \"already logged in\" for a short time on Direct IP, until the server drops the old connection.\n- The plugin's own example lobby has no floor and a plain pawn on purpose.\n- Windows only.\n \n## Roadmap\n \n- Steam and EOS cross-play (Steam and Epic players in one match). Research is done: EOS would be the shared service, with Steam players signing in through EOS Plus. It needs your own Steam App ID, and changes to Apply Settings and the login.\n- Voice channels and moderation (mute, kick) for UMP Voice.\n- Optional server password and stronger account security.\n \n## How it works inside (for developers)\n \nThe plugin has two modules and some config and content.\n \n- Multiplayer (runtime): the code that runs in the game.\n- MultiplayerEditor (editor only): the window. It is never part of a game or server build.\n \n• Settings: MP_Settings (saved to DefaultMultiplayer.ini), MP_Config (read-only helper)\n• Sessions (Steam, EOS): Multiplayer_Session_Subsystem, MP_EOS_Subsystem (login)\n• LAN: MP_LAN_Subsystem\n• Dedicated servers: MP_Dedicated_Subsystem\n• Menu: MP_MainMenu\n• Chat: MP_ChatComponent, MP_ChatWidget\n• Voice: MP_VoiceProvider (base), MP_EOS_VoiceProvider, MP_Engine_VoiceProvider, MP_DirectVoiceProvider (UMP Voice), MP_VoiceRelayComponent, MP_VoiceComponent\n• Registration: MP_AccountSubsystem (server accounts), MP_RegistrationComponent, MP_RegistrationWidget\n• Player controller: MP_PlayerController (holds the components)\n \nData flow\n \n1. You tick boxes in the window. Each change is saved to DefaultMultiplayer.ini.\n2. At runtime the menu and subsystems read those values, so nothing is hard-coded.\n3. Apply Settings edits DefaultEngine.ini as plain text (platform service, Steam or EOS sections, the net driver, the voice lines), after making a backup.\n4. The menu shows the buttons you chose and calls the right subsystem.\n \nThings worth knowing\n \n- On EOS, a Listen host is a lobby, and a dedicated server is a session. They are searched in different ways.\n- Steam and EOS use different net drivers, so Apply switches the net driver with the service.\n- The Steam test App ID is shared. Each session stores a Build ID, and the search asks the service for your Build ID only, then checks it again on your side.\n \n## License and credits\n \nCopyright (c) 2026 Vaibhav Dhabarde. All rights reserved.\n \nYou may use the plugin in your own games, commercial or not. You may not resell or redistribute it, or modified copies of it, as a product on its own. See LICENSE for the full text and NOTICE.md for what the plugin includes and for third-party notices.\n \nUnreal Engine, the Steamworks SDK and Epic Online Services belong to their owners and are not included in this plugin.\n \nContact: vaibhav.47521@gmail.com\n ",
      "id": "universal-multiplayer-plugin-ump"
    }
  ],
  "experience": [
    {
      "id": "byte-play",
      "company": "Byte Play",
      "dates": "Aug 2025 – Jan 2026",
      "role": "Game Developer",
      "points": [
        "Worked as a game developer, mainly in Unity, as a founding member of a startup.",
        "Managed and supervised a team of 12 to 15 people."
      ],
      "skills": [
        "Unity",
        "Team management"
      ],
      "story": "I was a founding member of Byte Play, a startup, and worked there as a game developer.\n\nThe projects I worked on are covered by an NDA, so I can’t share details here."
    },
    {
      "id": "gravity-studios",
      "company": "Gravity Studios",
      "dates": "Feb 2026 – Aug 2026",
      "role": "Unreal Developer",
      "points": [
        "Built 3D environments for real-life tournament sets and virtual production sets in Unreal Engine 5.",
        "Made real-time AR graphics and overlays for live tournament broadcasts.",
        "Used Blueprints for interactive features and broadcast automation.",
        "Optimized for 60 FPS real-time rendering."
      ],
      "skills": [
        "Unreal Engine 5",
        "Blueprints",
        "Virtual production",
        "Real-time AR graphics",
        "Optimization",
        "Video I/O"
      ],
      "story": "I worked as an Unreal developer on environments and live broadcast graphics for esports tournaments.\n\nThe mobile game I worked on is covered by an NDA, so I can’t name it here."
    }
  ],
  "cv": {
    "summary": "Game developer · Unreal Engine. Internships at Byte Play and Gravity Studios.",
    "file": ""
  },
  "contact": {
    "email": "",
    "phone": ""
  },
  "photo": "assets/images/whatsapp-image-2026-12-20-at-14-40-55.jpeg",
  "hero3d": {
    "gamepad": "assets/models/xbox-elite-controller-1.glb",
    "badges": [
      {
        "key": "unreal",
        "name": "Unreal Engine",
        "image": "",
        "model": "assets/models/unreal-engine-logo.glb",
        "hidden": false,
        "size": 170
      },
      {
        "key": "unity",
        "name": "Unity",
        "image": "",
        "model": "assets/models/unity-3d-logo.glb",
        "hidden": false,
        "size": 180
      },
      {
        "key": "cpp",
        "name": "C++",
        "image": "",
        "model": "assets/models/e3a5d3e564a64fb0ab39665f44632520.glb",
        "hidden": false,
        "size": 150
      },
      {
        "key": "python",
        "name": "Python",
        "image": "",
        "model": "assets/models/python-logo.glb",
        "hidden": false,
        "size": 165
      },
      {
        "key": "csharp",
        "name": "C#",
        "image": "",
        "model": "assets/models/c.glb",
        "hidden": false,
        "size": 150
      }
    ]
  },
  "socials": [
    {
      "name": "Instagram",
      "url": ""
    },
    {
      "name": "LinkedIn",
      "url": ""
    },
    {
      "name": "GitHub",
      "url": ""
    }
  ]
};
