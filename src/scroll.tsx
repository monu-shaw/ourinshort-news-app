import { toast } from 'react-toastify';
const fallbackImage = `https://media.istockphoto.com/id/1147544807/vector/thumbnail-image-vector-graphic.jpg?s=612x612&w=0&k=20&c=rnCKVbdxqkjlcs3xH87-9gocETqpspHFXu5dIGB4wuM=`

export interface items {
    "author": string | undefined,
    "title": string | undefined,
    "description": string | undefined,
    "url": string | undefined,
    "urlToImage": string | undefined,
    "publishedAt": string,
    "content": string | undefined
}

export default function ScrollableCard({item}: { item: items; }) {
    const shareFn = async () => {
        const shareData = {
            title: item.title || 'OurInshort news',
            text: item.description || item.content || 'Read this news story',
            url: item.url,
        }

        try {
           if (navigator.share) {
             await navigator.share(shareData)
             toast.success("Shared")
             return
           }

           if (navigator.clipboard && item.url) {
             await navigator.clipboard.writeText(item.url)
             toast.success("Article link copied")
             return
           }

           toast.info("Sharing is not supported by this browser")
        } catch (error) {
            const err = error as Error;
            if (err.name !== 'AbortError') {
              console.error(err.message)
              toast.error("Could not share this article")
            }
        }
       }

    const summary = item.description || item.content || 'No story summary is available.'

 return (
    <article className="article-card">
      <div className="article-shell">
        <img
          className="article-image"
          src={item.urlToImage || fallbackImage}
          alt={item.title ? `Image for ${item.title}` : 'News article'}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = fallbackImage
          }}
        />

        <div className="article-content">
          <div className="article-source" aria-label={`Source: ${item.author || 'Unknown source'}`}>
            {item.author || 'Unknown source'}
          </div>
          <h1>{item.title || 'Untitled story'}</h1>
          <p>{summary}</p>

          <div className="article-actions" aria-label="Article actions">
            <button type="button" className="share-button" onClick={shareFn}>
              <i className="bi bi-share-fill" aria-hidden="true" />
              <span>Share</span>
            </button>
            {item.url && (
              <a
                className="read-button"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read full story: ${item.title || 'Untitled story'} (opens in a new tab)`}
              >
                <i className="bi bi-book" aria-hidden="true" />
                <span>Read</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
 );
}