document.addEventListener ('DOMContentLoaded', () => {

    const artistsData = [
    {name: 'Jorge & Mateus', image: './img/artista-jorge-mateus.jpg' },
    {name: 'Zé Neto & Cristiano', image: './img/artista-ze-neto.jpg' },
    {name: 'Luan Santana', image: './img/artista-luan-santana.jpg' },
    {name: 'Matheus & Kauan', image: './img/artista-mateus-kauan.jpg' }
];

const albumsData = [
  { name: 'O Céu Explica Tudo (Ao Vivo)', artist: 'Henrique & Juliano', image: './img/album-ceu-explica.jpg'},
  { name: 'Nada como um dia após o outro', artist: 'Racionais', image: './img/album-vida-loka.jpg'},
  { name: 'HIT ME HARD AND SOFT', artist: 'Billie Eilish', image: './img/album-hit-me.jpg' },
  { name: 'CAJU', artist: 'Liniker', image: './img/album-caju.jpg' },
];

const artistGrid = document.querySelector('.artists-grid')
const albumsGrid = document.querySelector('.albums-grid')

artistsData.forEach( artist => {
    const artistsCard = document.createElement('div')
    artistsCard.classList.add('artists-card')

    artistsCard.innerHTML = `
<img src="${artist.image}" alt="imagem do ${artist.name}">
<div>
    <h3>${artist.name}</h3>
    <p>Artista</p>
</div>
`;

    artistGrid.appendChild(artistsCard)
})

albumsData.forEach( album => {
    const albumsCard = document.createElement('div')
    albumsCard.classList.add('albums-card')

    albumsCard.innerHTML = `
    <img src="${album.image}" alt="imagem do ${album.name}">
    <div>
        <h3>${album.name}</h3>
        <p>${album.artist}</p>
    </div>
    `

    
    albumsGrid.appendChild(albumsCard)
});
});
