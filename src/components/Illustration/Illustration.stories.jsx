import Illustration from './Illustration';

export default {
    title: 'Story/Illustration',
    component: Illustration,
    args: {
        text: ['Sample story text appears here, overlaid on the image.'],
        title: 'Story Title',
        choices: [],
    },
};

export const RoostersPlan = {
    args: {
        name: 'roosters_plan',
        title: "The Rooster's Plan",
        text: [
            'Once there was a rooster who announced that he was going to raid cattle in the Adda region.',
            "Everyone laughed. 'You're too small,' they said.",
            "The rooster only smiled. 'I may be small, but I am clever.'",
        ],
    },
};

export const GatheringFriends = {
    args: {
        name: 'gathering_friends',
        title: 'Gathering Friends',
        text: [
            'The rooster asked several animals to join him.',
            'A lion came for strength.',
            'A great bird came from the sky.',
            'A snake and a mouse also joined the journey.',
        ],
    },
};

export const MousesJob = {
    args: {
        name: 'mouses_job',
        title: "The Mouse's Job",
        text: [
            'They reached the place where the cattle were tied.',
            "'Mouse,' said the rooster, \"'Chew through every rope.'\"",
            'The tiny mouse quietly gnawed until every cow was free.',
        ],
    },
};

export const LionRoars = {
    args: {
        name: 'lion_roars',
        title: 'The Lion Roars',
        text: [
            "Now it was the lion's turn.",
            'The lion gave a mighty roar.',
            'The frightened herders ran away as fast as they could.',
        ],
    },
};

export const EachFriendHelps = {
    args: {
        name: 'each_friend_helps',
        title: 'Each Friend Helps',
        text: [
            'The bird circled overhead watching for danger.',
            'The snake frightened anyone who came too close.',
            'Working together, the animals safely drove the cattle away.',
        ],
    },
};

export const CleverVictory = {
    args: {
        name: 'clever_victory',
        title: 'A Clever Victory',
        text: [
            'Everyone had laughed at the rooster.',
            "But the rooster's clever plan succeeded because every friend used their own special talent.",
            'The journey ended in celebration.',
        ],
    },
};

export const TheLesson = {
    args: {
        name: 'the_lesson',
        title: 'The Lesson',
        text: [
            'Wisdom and teamwork can achieve what strength alone cannot.',
            'Even the smallest helper can make the biggest difference.',
        ],
        choices: [{ text: 'Read Again' }],
    },
};
