export const POPULAR_SERVICES = [
  { name:"DaVinci Resolve", color:"#00A6D6", emoji:"🎞️", category:"Video Editing" },
  { name:"Adobe Premiere Pro", color:"#9999FF", emoji:"🎬", category:"Video Editing" },
  { name:"Final Cut Pro", color:"#6B5B95", emoji:"✂️", category:"Video Editing" },
  { name:"Maxon Cinema 4D", color:"#0055FF", emoji:"🧊", category:"CGI & 3D" },
  { name:"Autodesk Maya", color:"#0696D7", emoji:"📐", category:"CGI & 3D" },
  { name:"Blender Studio", color:"#EA7600", emoji:"🔮", category:"CGI & 3D" },
  { name:"Foundry Nuke", color:"#F5A623", emoji:"💥", category:"Visual Production" },
  { name:"Adobe After Effects", color:"#00005B", emoji:"✨", category:"Visual Production" },
  { name:"Unreal Engine", color:"#222222", emoji:"⚔️", category:"Visual Production" },
  { name:"Pro Tools", color:"#722ED1", emoji:"🎙️", category:"Audio Production" },
  { name:"AWS Cloud", color:"#FF9900", emoji:"☁️", category:"Cloud Infrastructure" },
  { name:"Vercel", color:"#000000", emoji:"🚀", category:"Cloud Infrastructure" },
  { name:"Semrush", color:"#FF642D", emoji:"📈", category:"Marketing & PR" },
  { name:"QuickBooks", color:"#2CA01C", emoji:"📊", category:"Finance & Legal" },
  { name:"Deel HR", color:"#1B35FF", emoji:"🌐", category:"HR & Operations" },
  { name:"Netflix", color:"#E50914", emoji:"🎬", category:"Streaming" },
  { name:"Spotify", color:"#1DB954", emoji:"🎵", category:"Music" },
  { name:"Apple Music", color:"#FA233B", emoji:"🍎", category:"Music" },
  { name:"YouTube Premium", color:"#FF0000", emoji:"▶️", category:"Streaming" },
  { name:"Disney+", color:"#113CCF", emoji:"🏰", category:"Streaming" },
  { name:"Hulu", color:"#1CE783", emoji:"📺", category:"Streaming" },
  { name:"Amazon Prime", color:"#00A8E0", emoji:"📦", category:"Shopping" },
  { name:"HBO Max", color:"#5B2EFF", emoji:"🎭", category:"Streaming" },
  { name:"Apple TV+", color:"#555555", emoji:"🍿", category:"Streaming" },
  { name:"Adobe Creative Cloud", color:"#FF0000", emoji:"🎨", category:"Productivity" },
  { name:"Microsoft 365", color:"#D83B01", emoji:"💼", category:"Productivity" },
  { name:"Google One", color:"#4285F4", emoji:"☁️", category:"Storage" },
  { name:"iCloud", color:"#3693EB", emoji:"🌩️", category:"Storage" },
  { name:"Dropbox", color:"#0061FF", emoji:"📁", category:"Storage" },
  { name:"GitHub", color:"#6e40c9", emoji:"🐙", category:"Developer" },
  { name:"Notion", color:"#7c3aed", emoji:"📝", category:"Productivity" },
  { name:"Slack", color:"#611f69", emoji:"💬", category:"Productivity" },
  { name:"Zoom", color:"#2D8CFF", emoji:"📹", category:"Productivity" },
  { name:"LinkedIn Premium", color:"#0A66C2", emoji:"💼", category:"Career" },
  { name:"Duolingo Plus", color:"#58CC02", emoji:"🦜", category:"Education" },
  { name:"Headspace", color:"#F47D31", emoji:"🧘", category:"Wellness" },
  { name:"NordVPN", color:"#4687FF", emoji:"🛡️", category:"Security" },
  { name:"PlayStation Plus", color:"#003087", emoji:"🎮", category:"Gaming" },
  { name:"Xbox Game Pass", color:"#107C10", emoji:"🎮", category:"Gaming" },
  { name:"Nintendo Switch Online", color:"#E4000F", emoji:"🕹️", category:"Gaming" },
  { name:"Canva Pro", color:"#00C4CC", emoji:"🖌️", category:"Design" },
  { name:"Figma", color:"#F24E1E", emoji:"✏️", category:"Design" },
  { name:"ChatGPT Plus", color:"#10A37F", emoji:"🤖", category:"AI" },
  { name:"Midjourney", color:"#8B5CF6", emoji:"🎨", category:"AI" },
];

export const CATEGORIES = [
  "All",
  "Video Editing",
  "CGI & 3D",
  "Visual Production",
  "Audio Production",
  "Marketing & PR",
  "Cloud Infrastructure",
  "Finance & Legal",
  "HR & Operations",
  "Design",
  "Productivity",
  "Developer",
  "AI",
  "Storage",
  "Security",
  "Streaming",
  "Music",
  "Gaming",
  "Education",
  "Shopping",
  "Career",
  "Wellness",
  "Other"
];

export const CATEGORY_COLORS = {
  "Video Editing": "#FF5722",
  "CGI & 3D": "#9C27B0",
  "Visual Production": "#E91E63",
  "Audio Production": "#00BCD4",
  "Marketing & PR": "#FF9800",
  "Cloud Infrastructure": "#03A9F4",
  "Finance & Legal": "#4CAF50",
  "HR & Operations": "#673AB7",
  Streaming: "#E50914", Music: "#1DB954", Gaming: "#107C10", Productivity: "#D83B01",
  Storage: "#4285F4", Design: "#F24E1E", Security: "#4687FF", Wellness: "#F47D31",
  Education: "#58CC02", Shopping: "#00A8E0", Developer: "#6e40c9", Career: "#0A66C2",
  AI: "#10A37F", Other: "#8b5cf6",
};

export const BILLING_CYCLES = ["Monthly","Yearly","Weekly","Quarterly"];

export function getServiceData(name) {
  return POPULAR_SERVICES.find(s => s.name.toLowerCase() === name.toLowerCase()) || null;
}

export function generateColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  const colors = ["#8b5cf6","#ec4899","#06b6d4","#10b981","#f59e0b","#ef4444","#3b82f6","#a855f7","#14b8a6","#f97316","#6366f1","#84cc16"];
  return colors[Math.abs(hash) % colors.length];
}

export function toMonthly(price, cycle) {
  if (cycle === "Yearly") return price / 12;
  if (cycle === "Weekly") return price * 4.33;
  if (cycle === "Quarterly") return price / 3;
  return price;
}
