import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee-03-utils/marquee";

type Review = {
  name: string;
  username: string;
  body: string;
  profile: string;
};

const reviews: Review[] = [
  {
    name: "Anjali Menon",
    username: "@anjali.shoots",
    body: "“The seamless white sweep and overhead grid meant we went from lookbook frames to campaign shots without ever changing floors.”",
    profile:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&h=128&crop=faces&q=80",
  },
  {
    name: "Rinshad V K",
    username: "@thelongcut",
    body: "“Three Sony angles, four PodMics and a properly soundproof room — we recorded a full conversation in one calm, uninterrupted session.”",
    profile:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&h=128&crop=faces&q=80",
  },
  {
    name: "Meera Nair",
    username: "@meeracreates",
    body: "“From the Amaran RGB wash to the true-colour vanity mirrors, everything is thought through. Nothing to troubleshoot on shoot day.”",
    profile:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&h=128&crop=faces&q=80",
  },
  {
    name: "Arjun Sreekumar",
    username: "@arjunframes",
    body: "“Acoustic isolation and generator backup kept a three-hour commercial shoot completely steady, even when the power outside dipped.”",
    profile:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&h=128&crop=faces&q=80",
  },
  {
    name: "Devika Ravi",
    username: "@devika.mua",
    body: "“The prep suite is bright, private and steps from the main stage, so talent can move between looks without losing the mood.”",
    profile:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=128&h=128&crop=faces&q=80",
  },
  {
    name: "Faizal C K",
    username: "@faizal.directs",
    body: "“Thirteen backdrop options and a 13-foot ceiling gave us room to build three distinct worlds in a single booking.”",
    profile:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=128&h=128&crop=faces&q=80",
  },
  {
    name: "Soumya Krishnan",
    username: "@soumyamakes",
    body: "“Booked over WhatsApp, walked in at 6 AM, and by 8 we had a month of reels in the can with the kit already dialled in.”",
    profile:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=128&h=128&crop=faces&q=80",
  },
  {
    name: "Nikhil Jose",
    username: "@kochiroasters",
    body: "“Product frames on the cyclorama came out crisp and consistent — the softboxes and modifiers were already waiting on the floor.”",
    profile:
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=128&h=128&crop=faces&q=80",
  },
];

const ReviewCard = ({ profile, name, username, body }: Review) => {
  return (
    <Card className="relative w-85 max-w-[85vw] shrink-0 cursor-pointer overflow-hidden border border-border bg-card shadow-none p-4">
      <CardContent className="p-0 flex flex-col gap-2">
        <div className="flex flex-row items-center gap-2">
          <img
            className="rounded-full"
            width="32"
            height="32"
            alt={name}
            src={profile}
          />
          <div className="flex flex-col">
            <p className="text-sm font-medium text-foreground">{name}</p>
            <p className="text-xs font-medium text-muted-foreground">
              {username}
            </p>
          </div>
        </div>
        <p className="text-sm text-foreground leading-relaxed">{body}</p>
      </CardContent>
    </Card>
  );
};

const VerticalMarqueeDemo = () => {
  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
      <Marquee pauseOnHover className="[--duration:34s] w-full">
        {reviews.slice(0, 4).map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:34s] w-full">
        {reviews.slice(4).map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background"></div>
    </div>
  );
};

export default VerticalMarqueeDemo;
