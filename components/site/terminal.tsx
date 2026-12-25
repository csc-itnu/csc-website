"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";

import { XIcon } from "lucide-react";
import { useRouter } from "next/navigation";

import { setCompanion, tell } from "@/lib/companion";
import { FLAG_IDS, foundFlags, submitFlag } from "@/lib/secrets";
import { JOIN_URL, NAV } from "@/lib/site";

interface Line {
  id: number;
  text: string;
  tone?: "said" | "red";
}
type Reply = string | readonly string[];

const FILES: Record<string, Reply> = {
  ".csc1.9_s3cret.rot13": "pfp{u1qq3a_s1y3f}",
  "csc1.0_hellofriend.txt": [
    "You found the way in. Most people never look.",
    "Three flags are hidden on this site.",
    "Hand one in with: flag csc{...}",
    "Bring all three and the padlock gets something to wear.",
  ],
  "csc1.1_b4ckups.sh": "Not a text file. Run it: sh csc1.1_b4ckups.sh",
  "csc1.2_qwerty.fish": [
    "         o",
    "       o",
    "  ><(((º>",
    "",
    "He would like a tank by the window.",
  ],
};
const SCRIPT = "csc1.1_b4ckups.sh";

const HELP = [
  "ls            list files",
  "cat <file>    read a file",
  "sh <file>     run a script",
  "flag <flag>   hand in a flag",
  "hint          three nudges, no answers",
  "open <page>   go to a page",
  "pet           for the padlock",
  "clear, exit   the usual",
] as const;

const SMALL_TALK: Record<string, Reply> = {
  "509": "The ninth of May. Test your backups on the eighth.",
  cd: "There is only here.",
  fish: FILES["csc1.2_qwerty.fish"],
  fsociety: "You already said the word. You are in.",
  hack: "Nobody types that. Try: ls",
  hello: "Hello, friend.",
  help: HELP,
  hint: [
    "1. Robots are told where not to look.",
    "2. A page says more in its source than on the screen.",
    "3. Some files start with a dot. ls can show those too.",
  ],
  pwd: "/home/friend",
  rm: "No.",
  sudo: "You are not in the sudoers file. We told nobody.",
  whoami: "friend",
};

const TAKEOVER_MS = 5200;

/** The hidden terminal. Escape or `exit` closes it. */
export const Terminal = ({ onClose }: { onClose: () => void }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const count = useRef(1);
  const history = useRef<{ at: number; lines: string[] }>({
    at: 0,
    lines: [],
  });
  const timer = useRef(0);
  const [value, setValue] = useState("");
  const [lines, setLines] = useState<readonly Line[]>([
    { id: 0, text: "Hello, friend. Type help if you are new.", tone: "red" },
  ]);
  const router = useRouter();

  useEffect(() => {
    dialog.current?.showModal();
    return () => {
      window.clearTimeout(timer.current);
      delete document.documentElement.dataset.takeover;
    };
  }, []);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [lines]);

  const print = (reply: Reply, tone?: Line["tone"]) => {
    const added = [reply].flat().map((text) => {
      count.current += 1;
      return { id: count.current, text, tone };
    });
    setLines((before) => [...before, ...added]);
  };

  const takeover = () => {
    print("Encrypting everything…", "red");
    document.documentElement.dataset.takeover = "";
    timer.current = window.setTimeout(() => {
      delete document.documentElement.dataset.takeover;
      print([
        "Restored from backup. Nothing was touched.",
        "If this had been real, would yours have worked?",
      ]);
    }, TAKEOVER_MS);
  };

  const handIn = (flag: string) => {
    const result = submitFlag(flag);
    if (result === "wrong") {
      print("That is not one of ours.");
      return;
    }
    const left = FLAG_IDS.length - foundFlags().length;
    if (result === "again") {
      print("You already handed that one in.");
    } else if (left > 0) {
      print(`Correct. ${left} to go.`, "red");
    } else {
      print(
        [
          "Correct. That is all three.",
          "The padlock at the bottom of the page has its hood on.",
          "People who finish this should join the club. Type: open join",
        ],
        "red",
      );
    }
  };

  const openPage = (name: string) => {
    const page = name.replace(/^\//, "").toLowerCase();
    if (page === "join") {
      window.location.assign(JOIN_URL);
    } else if (page === "home" || NAV.some(({ href }) => href === `/${page}`)) {
      router.push(page === "home" ? "/" : `/${page}`);
      onClose();
    } else {
      print(
        `Pages: home, ${NAV.map(({ href }) => href.slice(1)).join(", ")}, join`,
      );
    }
  };

  const run = (input: string) => {
    const [name = "", ...rest] = input.split(/\s+/);
    const command = name.toLowerCase();
    const argument = rest.join(" ");
    if (command === "exit" || command === "quit") {
      onClose();
    } else if (command === "clear") {
      setLines([]);
    } else if (command === "ls") {
      const all = /^-\w*a/.test(argument);
      print(Object.keys(FILES).filter((file) => all || !file.startsWith(".")));
    } else if (command === "cat") {
      print(FILES[argument] ?? `No such file: ${argument || "(nothing)"}`);
    } else if (command === "sh" || command.startsWith("./")) {
      if (argument === SCRIPT || command === `./${SCRIPT}`) {
        takeover();
      } else {
        print("Nothing here runs under that name.");
      }
    } else if (command === "flag") {
      handIn(argument);
    } else if (command === "pet") {
      setCompanion(true);
      tell({ happy: true, text: "Even from in there. Thank you." });
      print("It purred.");
    } else if (command === "open") {
      openPage(argument);
    } else if (command.startsWith("csc{")) {
      handIn(input);
    } else {
      print(
        Object.hasOwn(SMALL_TALK, command)
          ? SMALL_TALK[command]
          : `${name}: not found. Try help`,
      );
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const input = value.trim();
    if (!input) {
      return;
    }
    print(`friend@csc:~$ ${input}`, "said");
    history.current.lines.push(input);
    history.current.at = history.current.lines.length;
    setValue("");
    run(input);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const { current: past } = history;
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      past.at = Math.min(
        past.lines.length,
        Math.max(0, past.at + (event.key === "ArrowUp" ? -1 : 1)),
      );
      setValue(past.lines[past.at] ?? "");
    } else if (event.key === "Tab" && !event.shiftKey && value.includes(" ")) {
      const [command, start = ""] = value.split(/\s+/);
      const match = Object.keys(FILES).find(
        (file) => start && file.startsWith(start),
      );
      if (match) {
        event.preventDefault();
        setValue(`${command} ${match}`);
      }
    }
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Hidden terminal"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) {
          onClose();
        }
      }}
      className="terminal m-auto h-[min(34rem,80svh)] w-[min(46rem,calc(100vw-2rem))] max-w-none overflow-hidden bg-[#0b0b0c] p-0 text-[#ececee] backdrop:bg-black/70"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-12 shrink-0 items-center justify-between bg-[#1b1b1d] pl-5">
          <span>friend@csc</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="grid size-12 cursor-pointer place-items-center hover:bg-[#a30d1a]"
          >
            <XIcon aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div
          ref={log}
          role="log"
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain px-5 pt-4 leading-relaxed break-words whitespace-pre-wrap"
        >
          {lines.map(({ id, text, tone }) => (
            <div
              key={id}
              className={
                tone === "red"
                  ? "text-[#ff5a5a]"
                  : tone === "said"
                    ? "text-[#a9a9b0]"
                    : undefined
              }
            >
              {text || "\u00A0"}
            </div>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex shrink-0 gap-2 p-5 pt-3">
          <label htmlFor="terminal-input" className="text-[#ff5a5a]">
            <span className="sr-only">Command</span>
            <span aria-hidden="true">~$</span>
          </label>
          <input
            id="terminal-input"
            // oxlint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            className="min-w-0 flex-1 bg-transparent text-base caret-[#ff3636] outline-none"
          />
        </form>
      </div>
    </dialog>
  );
};
