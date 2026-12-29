export const AVATARS = {
    pinguim : require('../images/ProfilePicture/01-pinguim.png'),
    pandaVermelho : require('../images/ProfilePicture/02-panda-vermelho.png'),
    perguica : require('../images/ProfilePicture/03-perguica.png'),
    gato : require('../images/ProfilePicture/04-gato.png'),
    corgi : require('../images/ProfilePicture/05-corgi.png'),
    panda : require('../images/ProfilePicture/06-panda.png'),
    koala : require('../images/ProfilePicture/07-koala.png'),
    foca : require('../images/ProfilePicture/08-foca.png'),
    coruja : require('../images/ProfilePicture/09-coruja.png'),
    catatua : require('../images/ProfilePicture/10-catatua.png'),
    tataruga : require('../images/ProfilePicture/11-tartaruga.png'),
    raposa : require('../images/ProfilePicture/12-raposa.png'),
    coelho : require('../images/ProfilePicture/13-coelho.png'),
    ourico : require('../images/ProfilePicture/14-ourico.png'),
    baleia : require('../images/ProfilePicture/15-baleia.png'),
};

export type AvatarId = keyof typeof AVATARS;
export const DEFAULT_AVATAR: AvatarId = 'pandaVermelho';
export function isAvatarId(value: unknown): value is AvatarId {
    return typeof value === 'string' && Object.prototype.hasOwnProperty.call(AVATARS, value);
}