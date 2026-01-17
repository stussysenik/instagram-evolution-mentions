import { writable, derived } from 'svelte/store';
import type { InstagramMention, Genre, Sentiment, Theme, MentionType } from '$lib/types';

// Load data
import mentionsData from '../../data/mentions.json';

// Create writable stores for filters
export const searchQuery = writable('');
export const selectedGenres = writable<Genre[]>([]);
export const selectedSentiments = writable<Sentiment[]>([]);
export const selectedThemes = writable<Theme[]>([]);
export const selectedMentionTypes = writable<MentionType[]>([]);
export const yearRange = writable<[number, number]>([2012, 2024]);

// All mentions (immutable)
export const allMentions = writable<InstagramMention[]>(mentionsData as InstagramMention[]);

// Filtered mentions based on current filter state
export const filteredMentions = derived(
	[allMentions, searchQuery, selectedGenres, selectedSentiments, selectedThemes, selectedMentionTypes, yearRange],
	([$allMentions, $searchQuery, $selectedGenres, $selectedSentiments, $selectedThemes, $selectedMentionTypes, $yearRange]) => {
		return $allMentions.filter(mention => {
			// Year filter
			if (mention.release_year < $yearRange[0] || mention.release_year > $yearRange[1]) {
				return false;
			}

			// Search query filter
			if ($searchQuery) {
				const query = $searchQuery.toLowerCase();
				const matchesSearch =
					mention.track_name.toLowerCase().includes(query) ||
					mention.artist_name.toLowerCase().includes(query) ||
					mention.lyric_line.toLowerCase().includes(query) ||
					mention.lyric_context.toLowerCase().includes(query);
				if (!matchesSearch) return false;
			}

			// Genre filter
			if ($selectedGenres.length > 0) {
				const hasGenre = mention.genres.some(g => $selectedGenres.includes(g));
				if (!hasGenre) return false;
			}

			// Sentiment filter
			if ($selectedSentiments.length > 0) {
				if (!$selectedSentiments.includes(mention.sentiment)) return false;
			}

			// Theme filter
			if ($selectedThemes.length > 0) {
				const hasTheme = mention.themes.some(t => $selectedThemes.includes(t));
				if (!hasTheme) return false;
			}

			// Mention type filter
			if ($selectedMentionTypes.length > 0) {
				if (!$selectedMentionTypes.includes(mention.mention_type)) return false;
			}

			return true;
		});
	}
);

// Summary statistics
export const stats = derived(filteredMentions, ($filteredMentions) => {
	const totalMentions = $filteredMentions.length;

	const byYear = $filteredMentions.reduce((acc, m) => {
		acc[m.release_year] = (acc[m.release_year] || 0) + 1;
		return acc;
	}, {} as Record<number, number>);

	const byGenre = $filteredMentions.reduce((acc, m) => {
		m.genres.forEach(g => {
			acc[g] = (acc[g] || 0) + 1;
		});
		return acc;
	}, {} as Record<Genre, number>);

	const bySentiment = $filteredMentions.reduce((acc, m) => {
		acc[m.sentiment] = (acc[m.sentiment] || 0) + 1;
		return acc;
	}, {} as Record<Sentiment, number>);

	const byTheme = $filteredMentions.reduce((acc, m) => {
		m.themes.forEach(t => {
			acc[t] = (acc[t] || 0) + 1;
		});
		return acc;
	}, {} as Record<Theme, number>);

	const byMentionType = $filteredMentions.reduce((acc, m) => {
		acc[m.mention_type] = (acc[m.mention_type] || 0) + 1;
		return acc;
	}, {} as Record<MentionType, number>);

	return {
		totalMentions,
		byYear,
		byGenre,
		bySentiment,
		byTheme,
		byMentionType
	};
});

// Reset all filters
export function resetFilters() {
	searchQuery.set('');
	selectedGenres.set([]);
	selectedSentiments.set([]);
	selectedThemes.set([]);
	selectedMentionTypes.set([]);
	yearRange.set([2012, 2024]);
}
