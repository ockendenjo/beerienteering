export interface StashesFile {
    demo: boolean;
    stashes: Stash[];
    showInstructions?: boolean;
}

export interface Stash {
    id: string;
    lat: number;
    lon: number;
    location: string;
    contents: string[];
    microtrot: boolean;
    type: StashType;
    w3w: string;
    points: number;
    visited: boolean;
    hide?: boolean;
}

type StashType = 'STASH' | 'HOUSE' | 'INFO';

export interface Tab {
    tab: HTMLElement;
    contents: HTMLElement;
    name: string;
    activate?: () => void;
}
