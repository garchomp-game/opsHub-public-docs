// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'OpsHub ヘルプセンター',
			defaultLocale: 'root',
			locales: {
				root: { label: '日本語', lang: 'ja' },
			},
			logo: {
				light: './src/assets/logo-light.svg',
				dark: './src/assets/logo-dark.svg',
				replacesTitle: false,
			},
			social: [],
			sidebar: [
				{
					label: 'はじめに',
					items: [
						{ label: 'OpsHub とは', link: '/getting-started/' },
						{ label: 'クイックスタート', link: '/getting-started/quick-start/' },
						{ label: 'ダッシュボード', link: '/getting-started/dashboard/' },
						{ label: 'ロールと権限', link: '/getting-started/roles/' },
					],
				},
				{
					label: 'ワークフロー（申請/承認）',
					items: [
						{ label: '概要', link: '/guides/workflows/' },
						{ label: '申請を作成する', link: '/guides/workflows/create-request/' },
						{ label: '承認・差戻し', link: '/guides/workflows/approve-reject/' },
					],
				},
				{
					label: 'プロジェクト管理',
					items: [
						{ label: '概要', link: '/guides/projects/' },
						{ label: 'プロジェクトの作成・設定', link: '/guides/projects/create-project/' },
						{ label: 'タスク管理（カンバン）', link: '/guides/projects/task-management/' },
					],
				},
				{
					label: '工数管理',
					items: [
						{ label: '概要', link: '/guides/timesheet/' },
						{ label: '工数を入力する', link: '/guides/timesheet/time-entry/' },
						{ label: '集計・レポート', link: '/guides/timesheet/reports/' },
					],
				},
				{
					label: 'テナント・ユーザー管理',
					items: [
						{ label: 'テナント管理', link: '/guides/tenant-management/' },
						{ label: 'ユーザー管理・招待', link: '/guides/user-management/' },
					],
				},
				{
					label: '経費管理',
					items: [
						{ label: '概要', link: '/guides/expenses/' },
					],
				},
				{
					label: '管理者ガイド',
					items: [
						{ label: 'テナント設定', link: '/admin/tenant-settings/' },
						{ label: '監査ログ', link: '/admin/audit-logs/' },
					],
				},
				{
					label: 'FAQ',
					items: [
						{ label: 'よくある質問', link: '/faq/' },
					],
				},
			],
		}),
	],
});
