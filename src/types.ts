/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ObstacleOption {
  id: string;
  title: string;
  emoji: string;
  description: string;
  khamchibekAdvice: string;
}

export interface NiyyahData {
  name: string;
  targetSeason: string;
  selectedDua: string;
  customDua?: string;
  obstacleId?: string;
  country?: string;
  city?: string;
}

export interface Testimonial {
  name: string;
  city: string;
  year: string;
  text: string;
  rating: number;
}
