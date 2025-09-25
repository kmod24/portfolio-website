import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';

// links assets
import linkedinimg from './linkedinimg.png';
import githubimg from './githubimg.png'
import spotifyimg from './spotifyimg.png';
import discordimg from './discordimg.png';
import reactimg from './reactimg.png';
import nodejsimg from './nodejsimg.png';
//import Diary from '@/app/components/Pages/diary';


export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    linkedinimg,
    githubimg,
    spotifyimg,
    discordimg,
    reactimg,
    nodejsimg,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark
};

export const workData = [
    {
        title: 'youtube',
        description: 'travel diaries, fashion, & tech',
        bgImage: '/work-1.png',
        link: 'https://www.youtube.com/@kmod24', 
    },
    {
        title: 'diary',
        description: '',
        bgImage: '/work-2.png', //add a link for diary
        
    },
    {
        title: 'now',
        description: '',
        bgImage: '/work-3.png', // make a new react page for blog
    },
]

export const serviceData = [
    { title: 'Moodboard', description: 'Turns a few words into a personal mood board!', link: 'https://github.com/kmod24/moodboard' },
    { title: 'BrainrotGPT', description: 'Explains complex ideas in simple, "Brainrot" terms!', link: 'https://github.com/kmod24/BrainrotGPT' },
    { title: 'coffeedex', description: 'Tracks users favorite coffee shops and drinks!', link: 'https://github.com/kmod24/coffeedex' },
]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'Python, Java, C++, JavaScript/TypeScript, HTML/CSS' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'B.S in Computer Science' },
    // { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 5 projects' }
];

export const toolsData = [
    assets.vscode, assets.firebase, assets.reactimg, assets.nodejsimg, assets.git 
    //replace with react, node.js
];