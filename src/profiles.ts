/** The profiles on Contact, in the order of the page. The build copies only these icons into it. */
import {
  siDevdotto,
  siFacebook,
  siFreecodecamp,
  siGithub,
  siHashnode,
  siIndiehackers,
  siInstagram,
  siMedium,
  siPeerlist,
  siPinterest,
  siProducthunt,
  siReddit,
  siThreads,
  siX,
  siYcombinator,
} from "simple-icons";

/** The same on every site. */
export const username = "pawanannepu";

// simple-icons left this one out after version 13. It was public domain (CC0) there too.
const linkedin = {
  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

/** Each icon is one shape in a box of 24x24. */
export const profiles = [
  {
    name: "LinkedIn",
    url: `https://www.linkedin.com/in/${username}/`,
    icon: linkedin.path,
  },
  {
    name: "GitHub",
    url: `https://github.com/${username}`,
    icon: siGithub.path,
  },
  {
    name: "X",
    url: `https://x.com/${username}`,
    icon: siX.path,
  },
  {
    name: "Reddit",
    url: `https://www.reddit.com/user/${username}/`,
    icon: siReddit.path,
  },
  {
    name: "Instagram",
    url: `https://www.instagram.com/${username}/`,
    icon: siInstagram.path,
  },
  {
    name: "Threads",
    url: `https://www.threads.com/@${username}`,
    icon: siThreads.path,
  },
  {
    name: "Facebook",
    url: `https://www.facebook.com/${username}`,
    icon: siFacebook.path,
  },
  {
    name: "Pinterest",
    url: `https://www.pinterest.com/${username}/`,
    icon: siPinterest.path,
  },
  {
    name: "Medium",
    url: `https://medium.com/@${username}`,
    icon: siMedium.path,
  },
  {
    name: "Hashnode",
    url: `https://hashnode.com/@${username}`,
    icon: siHashnode.path,
  },
  {
    name: "DEV",
    url: `https://dev.to/${username}`,
    icon: siDevdotto.path,
  },
  {
    name: "freeCodeCamp",
    url: `https://forum.freecodecamp.org/u/${username}`,
    icon: siFreecodecamp.path,
  },
  {
    name: "Hacker News",
    url: `https://news.ycombinator.com/user?id=${username}`,
    icon: siYcombinator.path,
  },
  {
    name: "Product Hunt",
    url: `https://www.producthunt.com/@${username}`,
    icon: siProducthunt.path,
  },
  {
    name: "Peerlist",
    url: `https://peerlist.io/${username}`,
    icon: siPeerlist.path,
  },
  {
    name: "Indie Hackers",
    url: `https://www.indiehackers.com/${username}`,
    icon: siIndiehackers.path,
  },
];
