import Link from "next/link";
import { notFound } from "next/navigation";
import "../blog.css";




export default function TwoTwoFive() {
  return (
    <article className="blog-post">
       <Link className="back" href="/">← Home</Link>



      <h1>Part 3: Instagram Is Working as Designed</h1>

<p>Instagram's ranking systems rely on signals that help predict how users are likely to interact with content. Mosseri has described sends as particularly relevant for reaching people who do not already follow a creator, while likes are relatively more important for connected audiences. 
But content that travels widely is not necessarily content that creates meaningful connection.
A photograph from a friend's ordinary afternoon might matter more to you than a viral video, even if the video generates substantially more engagement.
Similarly, for a creator, reaching the right hundred people might be more valuable than reaching ten thousand people who have no lasting interest in their work.
This distinction is relevant to conversations about declining likes, views, and follower growth.
A decline in visible engagement may affect a creator's reach, commercial opportunities, and perception of success. But those numbers alone do not establish whether the creator's work has become less meaningful or whether the audience values it less.
There are several possible explanations for changes in reach, and the numbers themselves do not identify which explanation applies.
Visibility tells us something about distribution.
Engagement tells us something about behavior.
Neither necessarily tells us the full value of an interaction.

</p>


<h3>The limits of what we measure</h3>
<p>

    Part of our dissatisfaction comes from expecting platforms to prioritize qualities that their most visible performance measures do not fully represent.
We want connection, originality, intellectual stimulation, and discovery.
Yet our observable activity may communicate a stronger preference for entertainment, familiarity, and immediate gratification.

A recommendation can earn a click without expanding someone’s perspective. A video can attract thousands of views without leaving a lasting impression. 
And a creator can reach relatively few people while producing something genuinely valuable. 
The irony is that none of these outcomes indicates a failure of the system. It is doing what it was designed to do. 
Even when its definition of success falls short of our expectations, I wouldn't classify this as a technical defect.
</p>


<p>

</p>


<p>


<h3>Sources & further reading</h3>

</p>
       <ol>
    <li>
      Instagram (2023).{" "}
      <a
        href="https://www.webwire.com/ViewPressRel.asp?aId=305828"
        target="_blank"
        rel="noopener noreferrer"
      >
        Instagram Ranking Explained
      </a>
      <p>
        Explains the role of ranking signals in determining content visibility.
      </p>
    </li>

    <li>
      Sullivan, M. (2025).{" "}
      <a
        href="https://torro.io/blog/instagram-algorithm-2025-explained"
        target="_blank"
        rel="noopener noreferrer"
      >
        Instagram Algorithm 2025 (Explained by Adam Mosseri)
      </a>
      <p>
        Summarizes Mosseri's explanations of watch time, likes, sends,
        and connected versus unconnected reach. This is a secondary source,
        not an official Instagram publication.
      </p>
    </li>

    <li>
      Kim, D. W., Buntain, C., &amp; Ciampaglia, G. L. (2026).{" "}
      <a
        href="https://dl.acm.org/doi/epdf/10.1145/3817029"
        target="_blank"
        rel="noopener noreferrer"
      >
        Understanding the Gap Between Stated and Revealed Preferences in
        Social Media News Feeds
      </a>
      <p>
        Examines the distinction between observable engagement behavior
        and users' stated values.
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