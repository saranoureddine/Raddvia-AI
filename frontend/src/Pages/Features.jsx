import FeatureCard from "../components/FeatureCard";

const features = [
  { icon: "mail", title: "Email Management", text: "Organize, prioritize, and keep your inbox clean automatically." },
  { icon: "spark", title: "AI Replies", text: "Generate professional, context-aware email responses in seconds." },
  { icon: "layers", title: "Multi-account Inbox", text: "Manage your Gmail and Outlook accounts in one unified inbox." },
  { icon: "bell", title: "Smart Reminders", text: "Never miss a follow-up with AI-powered reminders and nudges." },
  { icon: "sliders", title: "Tone Control", text: "Customize your reply tone: professional, friendly, concise, and more." },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <span className="badge">Features</span>
        <h2>Powerful Features for a Smarter Inbox</h2>
        <p>
          Everything you need to manage your emails efficiently, respond faster,
          and stay on top of what matters.
        </p>
        <div className="cards">
          {features.map(({ icon, title, text }) => (
            <FeatureCard key={title} icon={icon} title={title} text={text} />
          ))}
        </div>
      </div>
    </section>
  );
}
