export type MentionType = 'instagram' | 'ig' | 'gram' | 'insta' | 'compound';
export type Sentiment = 'positive' | 'negative' | 'neutral';
export type Theme = 'fame' | 'dating' | 'flexing' | 'criticism' | 'lifestyle' | 'authenticity' | 'social_media';
export type Genre = 'hip-hop' | 'pop' | 'r&b' | 'rock' | 'country' | 'electronic' | 'other';

export interface InstagramMention {
	id: string;
	track_name: string;
	artist_name: string;
	release_date: string;
	release_year: number;
	genres: Genre[];

	mention_type: MentionType;
	matched_term: string;
	lyric_line: string;
	lyric_context: string;

	sentiment: Sentiment;
	themes: Theme[];

	// Optional enrichment
	spotify_id?: string;
	genius_url?: string;
	chart_peak?: number;
}

export interface YearlySummary {
	year: number;
	total_mentions: number;
	by_genre: Record<Genre, number>;
	by_sentiment: Record<Sentiment, number>;
	by_theme: Record<Theme, number>;
	top_tracks: Pick<InstagramMention, 'track_name' | 'artist_name' | 'lyric_line'>[];
}

export interface ThemeCluster {
	theme: Theme;
	count: number;
	examples: Pick<InstagramMention, 'track_name' | 'artist_name' | 'lyric_line'>[];
	related_themes: Theme[];
}

export interface ChapterData {
	id: string;
	title: string;
	subtitle: string;
	yearRange: [number, number];
	keyStats: {
		label: string;
		value: string | number;
	}[];
	highlights: InstagramMention[];
}
