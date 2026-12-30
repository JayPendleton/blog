import Link from "next/link";
import { notFound } from "next/navigation";
import "../blog.css";


import FeedbackLoop from "./feedbackloop";



export default function TwoTwoFive() {
  return (
    <article className="blog-post">
       {/* <Link className="back" href="/">← Home</Link> */}



      <h1>Part 1: Instagram Is Not for You</h1>

       
<p>Instagram is not for you, if you can not play the game.
My livelihood doesn't depend on Instagram, but I recognize the economics of visibility. 
Playing the game means understanding what Instagram rewards and adapting accordingly. 
What once felt like organic self-expression has become a calculated decision about what deserves to be seen. 
Before posting, we consider aesthetics, audience reactions, and algorithmic visibility, allowing anticipated performance to influence our creativity.
We have become so accustomed to this process that we rarely question the incentives behind it. 
Instagram's greatest contradiction is that the very behaviors we criticize are the ones its system is designed to reward.

</p>


<h3>You have told the algorithm what you like, but not necessarily what you value</h3>
<p>Adam Mosseri, head of Instagram, discussed how the platform determines what we see in his <a
            href="https://www.instagram.com/p/Dc1CcoYgZD_/"
            target="_blank"
            rel="noopener noreferrer"
          >September 2026 ranking series. </a>
He explained that Instagram uses ranking systems to help people find content they are likely to value while creating opportunities for creators to reach audiences. 
These systems consider engagement alongside factors such as originality, recency, and increasingly sophisticated AI models that predict what users may find relevant.
The system learns from our behavior. However, behavior is not always an accurate representation of intention, nor is attention really evidence of value.
</p>

<p>One of the most common complaints about Instagram is people no longer see enough posts from their friends.
You might spend several minutes watching a stranger explain their morning routine while scrolling past a photograph your friend posted. 
You might send an entertaining video to five people but quietly appreciate an update from someone you care about without liking, commenting, or sharing it.
To you, these experiences carry entirely different meanings. To a recommendation system, they produce different observable signals.

This illustrates the distinction between stated and revealed preferences: what people say they value and what their observable behavior suggests they prefer. <br/>
You value connection, but your behavior may communicate entertainment. <br/>
You value originality, but your behavior may communicate familiarity.<br/>
You value intellectual growth, but your behavior may communicate immediate stimulation.<br/>

The algorithm is not misunderstanding your behavior. It is interpreting your activity accurately while failing to capture the complexity of your intentions.

A photograph from a friend's ordinary afternoon may mean more to you than a viral video, even if the video generates considerably more engagement. The difference is not visible in the numbers.

Visibility tells us something about distribution. Engagement tells us something about behavior. Neither captures the full value of an interaction.
The issue is what attracts our attention and what we value are not always the same thing.
</p>

<h3>The illusion of choice</h3>
<p>
If our behavior does not always reflect what we value, how much control do we really have over the recommendations built from that behavior?
Adam Mosseri has emphasized the controls available to users for shaping their recommendations, however, that does not mean full autonomy over the experience.
On Instagram, personalization gives us some control over what we encounter, within an environment already shaped by algorithmic decisions. You can follow hundreds of people, express preferences, and adjust your recommendations, while Instagram's ranking systems continue to influence which content receives visibility and competes for your attention.

 
</p>
<p><b>Understand the feedback loop.</b></p>

<FeedbackLoop />
<p>

    You engage with content. The system interprets that behavior as a signal of preference and recommends similar material. Repeated exposure may strengthen familiarity, making future engagement more likely. 

Over time, the distinction between what we independently prefer and what we have learned to prefer becomes increasingly difficult to identify.
At what point does an algorithm stop reflecting our interests and begin participating in their formation?
Our preferences do not develop in isolation. An aesthetic, lifestyle, product, or perspective may become increasingly appealing through repeated exposure, gradually influencing what we consider desirable, familiar, or even representative of our identity.
This challenges the assumption that having choices means exercising complete independence over them.
We may be in control of the clicks, but not entirely of the curiosity behind them. The algorithm responds to our interests AND helps shape them.
</p>


<h3>Sources & further reading</h3>

      <ol>
        <li>
          <a
            href="https://www.instagram.com/p/Dc1CcoYgZD_/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram Ranking in 2026: What Mosseri's Three-Part Series Actually Says
          </a>
          <p>
            Analysis of the September 2026 ranking series, including
            engagement, originality, recency, and personalization.
          </p>
        </li>

        <li>
          <a
            href="https://www.bazzaal.com/blog/instagram-algorithm-2026-mosseri"
            target="_blank"
            rel="noopener noreferrer"
          >
            How the Instagram Algorithm Works in 2026: Mosseri's Ranking Videos
          </a>
          <p>
            A breakdown of Mosseri's explanations with transcribed excerpts.
          </p>
        </li>

        <li>
          <a
            href="https://dl.acm.org/doi/epdf/10.1145/3817029"
            target="_blank"
            rel="noopener noreferrer"
          >
            Understanding the Gap Between Stated and Revealed Preferences
            in Social Media News Feeds
          </a>
          <p>
            Research examining the distinction between stated user values
            and observable engagement behavior.
          </p>
        </li>
      </ol>
    
  


<p><b></b></p>

<p>
</p>
	



      <hr />
    </article>
  );
}