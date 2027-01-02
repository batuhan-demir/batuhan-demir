export const config = {
  user: "batuhan-demir",
  signText: "BATUHAN",
  city: { name: "Isparta", latitude: 37.76, longitude: 30.55 },
  books: [
    { title: "Node.js", color: "#5fa04e", ink: "#10240c" },
    { title: "Go", color: "#4fc3dc", ink: "#06303a" },
    { title: "TypeScript", color: "#3b78c4", ink: "#f2f6fb" },
    { title: "Python", color: "#e8c34a", ink: "#3a2d05" },
    { title: "Dart", color: "#2f8f9d", ink: "#eefafb" },
  ],
  maxPullRequests: 20,
  outputFile: "dist/room.svg",
  githubToken: process.env.GITHUB_TOKEN ?? "",
};
