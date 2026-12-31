import type { AppDef } from "../types/app";

export const APPS: AppDef[] = [
    {
        id: 'registration',
        title: 'Register for GrizzHacks',
        icon: '/shared/assets/registration256.png',
        url: '/apps/register/index.html'
    },
    {
        id: 'about-us',
        title: 'About GrizzHacks',
        icon: '/shared/assets/globe_gh9_256.png',
        url: '/apps/about-us/index.html'
    },
    {
        id: 'schedule',
        title: 'Schedule',
        icon: '/shared/assets/schedule256.png',
        url: '/apps/schedule/index.html'
    },
    {
        id: 'tracks',
        title: 'Tracks',
        icon: '/shared/assets/cd_gh9_256.png',
        url: '/apps/tracks/index.html'
    },
    // TODO
    // {
    //     id: 'sponsors',
    //     title: 'Sponsors',
    //     icon: '/shared/assets/placeholder-icon.png',
    //     url: '/apps/_template/index.html'
    // },
    {
        id: 'faq',
        title: 'F.A.Q.',
        icon: '/shared/assets/faq_gh9_256.png',
        url: '/apps/faq/index.html'
    },
    {
        id: 'team',
        title: 'Team',
        icon: '/shared/assets/teams_gh9_256.png',
        url: '/apps/team/index.html'
    },
];
