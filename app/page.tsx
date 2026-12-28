'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Gem, Image as ImageIcon, Menu, Minus, Plus, ShoppingBag, Sparkles, Star, Trash2, X } from 'lucide-react'

// ─── Tipos ──────────────────────────────────────────────────────────────────

type Product = {
  id: number
  name: string
  category: string
  price: number
  description: string
  image: string
  /** Caminhos das fotos locais em public/imagens/produtos/{id}/  */
  images?: string[]
}

// ─── Dados dos produtos ──────────────────────────────────────────────────────
// Para adicionar fotos próprias:
//   1. Coloque as imagens em: public/imagens/produtos/{id}/foto1.jpg, foto2.jpg ...
//   2. Adicione os caminhos no campo "images" do produto correspondente.
//      Ex: images: ['/imagens/produtos/1/foto1.jpg', '/imagens/produtos/1/foto2.jpg']
// ────────────────────────────────────────────────────────────────────────────

const products: Product[] = [
  {
    id: 7,
    name: 'Pulseira Estrela Cravejado',
    category: 'Pulseiras',
    price: 109.99,
    description: '',
    image: '/imagens/produtos/7/foto1.webp',
    images: ['/imagens/produtos/7/foto1.webp'],
  },
  {
    id: 8,
    name: 'Pulseira Reta Cravejado',
    category: 'Pulseiras',
    price: 109.99,
    description: '',
    image: '/imagens/produtos/8/foto1.webp',
    images: ['/imagens/produtos/8/foto1.webp'],
  },
  {
    id: 9,
    name: 'Pulseira Elo Ponto de Luz Coração',
    category: 'Pulseiras',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/9/foto.webp',
    images: ['/imagens/produtos/9/foto.webp'],
  },
  {
    id: 10,
    name: 'Pulseira 2 Fios',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/10/foto.webp',
    images: ['/imagens/produtos/10/foto.webp'],
  },
  {
    id: 11,
    name: 'Pulseira 2 Fios',
    category: 'Pulseiras',
    price: 169.99,
    description: '',
    image: '/imagens/produtos/11/foto.webp',
    images: ['/imagens/produtos/11/foto.webp'],
  },
  {
    id: 12,
    name: 'Pulseira 2 Fios Nó',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/12/foto.webp',
    images: ['/imagens/produtos/12/foto.webp'],
  },
  {
    id: 13,
    name: 'Pulseira 2 Fios Nó Brilhante',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/13/foto.webp',
    images: ['/imagens/produtos/13/foto.webp'],
  },
  {
    id: 14,
    name: 'Pulseira Árvore da Vida',
    category: 'Pulseiras',
    price: 99.99,
    description: '',
    image: '/imagens/produtos/14/foto.webp',
    images: ['/imagens/produtos/14/foto.webp'],
  },
  {
    id: 16,
    name: 'Pulseira Lacraia 3,3m',
    category: 'Pulseiras',
    price: 189.99,
    description: '',
    image: '/imagens/produtos/16/foto.webp',
    images: ['/imagens/produtos/16/foto.webp'],
  },
  {
    id: 17,
    name: 'Pulseira Reviera',
    category: 'Pulseiras',
    price: 189.99,
    description: '',
    image: '/imagens/produtos/17/foto.webp',
    images: ['/imagens/produtos/17/foto.webp'],
  },
  {
    id: 18,
    name: 'Pulseira Transilin',
    category: 'Pulseiras',
    price: 144.99,
    description: '',
    image: '/imagens/produtos/18/foto.webp',
    images: ['/imagens/produtos/18/foto.webp'],
  },
  {
    id: 20,
    name: 'Pulseira Trevo',
    category: 'Pulseiras',
    price: 279.99,
    description: '',
    image: '/imagens/produtos/20/foto.webp',
    images: ['/imagens/produtos/20/foto.webp'],
  },
  {
    id: 21,
    name: 'Pulseira Trevo Azul',
    category: 'Pulseiras',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/21/foto.webp',
    images: ['/imagens/produtos/21/foto.webp'],
  },
  {
    id: 22,
    name: 'Pulseira Trevo Cravejado',
    category: 'Pulseiras',
    price: 279.99,
    description: '',
    image: '/imagens/produtos/22/foto.webp',
    images: ['/imagens/produtos/22/foto.webp'],
  },
  {
    id: 23,
    name: 'Pulseira 2 Fios Detalhes Bolinha',
    category: 'Pulseiras',
    price: 279.99,
    description: '',
    image: '/imagens/produtos/23/foto.webp',
    images: ['/imagens/produtos/23/foto.webp'],
  },
  {
    id: 25,
    name: 'Pulseira Infinito',
    category: 'Pulseiras',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/25/foto.webp',
    images: ['/imagens/produtos/25/foto.webp'],
  },
  {
    id: 26,
    name: 'Pulseira Simples Coração',
    category: 'Pulseiras',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/26/foto.webp',
    images: ['/imagens/produtos/26/foto.webp'],
  },
  {
    id: 27,
    name: 'Pulseira 3 fios',
    category: 'Pulseiras',
    price: 179.99,
    description: '',
    image: '/imagens/produtos/27/foto.webp',
    images: ['/imagens/produtos/27/foto.webp'],
  },
  {
    id: 28,
    name: 'Pulseira Feminina Lacraia 2,5MM',
    category: 'Pulseiras',
    price: 124.99,
    description: '',
    image: '/imagens/produtos/28/foto.webp',
    images: ['/imagens/produtos/28/foto.webp'],
  },
  {
    id: 29,
    name: 'Pulseira Feminina Pipoca 3x1',
    category: 'Pulseiras',
    price: 144.99,
    description: '',
    image: '/imagens/produtos/29/foto.webp',
    images: ['/imagens/produtos/29/foto.webp'],
  },
  {
    id: 30,
    name: 'Pulseira Inspiração Van Cleef Detalhes de Zircônia',
    category: 'Pulseiras',
    price: 189.99,
    description: '',
    image: '/imagens/produtos/30/foto.webp',
    images: ['/imagens/produtos/30/foto.webp'],
  },
  {
    id: 32,
    name: 'Pulseira Simples',
    category: 'Pulseiras',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/32/foto.webp',
    images: ['/imagens/produtos/32/foto.webp'],
  },
  {
    id: 33,
    name: 'Pulseira Van Cleef 17cm + Extensor',
    category: 'Pulseiras',
    price: 149.99,
    description: '',
    image: '/imagens/produtos/33/foto.webp',
    images: ['/imagens/produtos/33/foto.webp'],
  },
  {
    id: 34,
    name: 'Piercing Coração Cod 1',
    category: 'Piercing',
    price: 44.99,
    description: '',
    image: '/imagens/produtos/34/foto.webp',
    images: ['/imagens/produtos/34/foto.webp'],
  },
  {
    id: 35,
    name: 'Piercing de Umbigo Flor',
    category: 'Piercing',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/35/foto.webp',
    images: ['/imagens/produtos/35/foto.webp'],
  },
  {
    id: 36,
    name: 'Piercing Luxo',
    category: 'Piercing',
    price: 65.99,
    description: '',
    image: '/imagens/produtos/36/foto.webp',
    images: ['/imagens/produtos/36/foto.webp'],
  },
  {
    id: 37,
    name: 'Piercing Nariz',
    category: 'Piercing',
    price: 29.99,
    description: '',
    image: '/imagens/produtos/37/foto.webp',
    images: ['/imagens/produtos/37/foto.webp'],
  },
  {
    id: 38,
    name: 'Piercing Ponto Luz',
    category: 'Piercing',
    price: 29.99,
    description: '',
    image: '/imagens/produtos/38/foto.webp',
    images: ['/imagens/produtos/38/foto.webp'],
  },
  {
    id: 39,
    name: 'Piercing Tragus Flor Lisa',
    category: 'Piercing',
    price: 39.99,
    description: '',
    image: '/imagens/produtos/39/foto.webp',
    images: ['/imagens/produtos/39/foto.webp'],
  },
  {
    id: 40,
    name: 'Piercing Tragus 3 Flores',
    category: 'Piercing',
    price: 44.99,
    description: '',
    image: '/imagens/produtos/40/foto.webp',
    images: ['/imagens/produtos/40/foto.webp'],
  },
  {
    id: 41,
    name: 'Piercing Tragus Bolinha',
    category: 'Piercing',
    price: 44.99,
    description: '',
    image: '/imagens/produtos/41/foto.webp',
    images: ['/imagens/produtos/41/foto.webp'],
  },
  {
    id: 42,
    name: 'Piercing Tragus Borboleta',
    category: 'Piercing',
    price: 44.99,
    description: '',
    image: '/imagens/produtos/42/foto.webp',
    images: ['/imagens/produtos/42/foto.webp'],
  },
  {
    id: 43,
    name: 'Piercing Tragus Borboleta Cod 3',
    category: 'Piercing',
    price: 44.99,
    description: '',
    image: '/imagens/produtos/43/foto.webp',
    images: ['/imagens/produtos/43/foto.webp'],
  },
  {
    id: 44,
    name: 'Piercing Tragus Coração Cravejado',
    category: 'Piercing',
    price: 64.99,
    description: '',
    image: '/imagens/produtos/44/foto.webp',
    images: ['/imagens/produtos/44/foto.webp'],
  },
  {
    id: 45,
    name: 'Piercing Tragus Corrente',
    category: 'Piercing',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/45/foto.webp',
    images: ['/imagens/produtos/45/foto.webp'],
  },
  {
    id: 46,
    name: 'Piercing Tragus Curva',
    category: 'Piercing',
    price: 44.99,
    description: '',
    image: '/imagens/produtos/46/foto.webp',
    images: ['/imagens/produtos/46/foto.webp'],
  },
  {
    id: 47,
    name: 'Piercing Tragus Flor',
    category: 'Piercing',
    price: 44.99,
    description: '',
    image: '/imagens/produtos/47/foto.webp',
    images: ['/imagens/produtos/47/foto.webp'],
  },
  {
    id: 48,
    name: 'Piercing Tragus Folhas',
    category: 'Piercing',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/48/foto.webp',
    images: ['/imagens/produtos/48/foto.webp'],
  },
  {
    id: 49,
    name: 'Piercing Tragus Mini Borboleta',
    category: 'Piercing',
    price: 39.99,
    description: '',
    image: '/imagens/produtos/49/foto.webp',
    images: ['/imagens/produtos/49/foto.webp'],
  },
  {
    id: 50,
    name: 'Piercing Tragus Zircônia',
    category: 'Piercing',
    price: 44.99,
    description: '',
    image: '/imagens/produtos/50/foto.webp',
    images: ['/imagens/produtos/50/foto.webp'],
  },
  {
    id: 51,
    name: 'Piercing Umbigo Coração Cravejado',
    category: 'Piercing',
    price: 44.99,
    description: '',
    image: '/imagens/produtos/51/foto.webp',
    images: ['/imagens/produtos/51/foto.webp'],
  },
  {
    id: 52,
    name: 'Piercing Umbigo Coração Vermelho',
    category: 'Piercing',
    price: 39.99,
    description: '',
    image: '/imagens/produtos/52/foto.webp',
    images: ['/imagens/produtos/52/foto.webp'],
  },
  {
    id: 53,
    name: 'Piercing Umbigo Coroa',
    category: 'Piercing',
    price: 39.99,
    description: '',
    image: '/imagens/produtos/53/foto.webp',
    images: ['/imagens/produtos/53/foto.webp'],
  },
  {
    id: 54,
    name: 'Piercing Umbigo Gota',
    category: 'Piercing',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/54/foto.webp',
    images: ['/imagens/produtos/54/foto.webp'],
  },
  {
    id: 55,
    name: 'Tornozeleira conchinhas',
    category: 'Tornozeleiras',
    price: 74.99,
    description: '',
    image: '/imagens/produtos/55/foto.jpeg',
    images: ['/imagens/produtos/55/foto.jpeg'],
  },
  {
    id: 56,
    name: 'Tornozeleira conchinhas e estrelinhas',
    category: 'Tornozeleiras',
    price: 73.99,
    description: '',
    image: '/imagens/produtos/56/foto.jpeg',
    images: ['/imagens/produtos/56/foto.jpeg'],
  },
  {
    id: 57,
    name: 'Tornozeleira coração',
    category: 'Tornozeleiras',
    price: 74.99,
    description: '',
    image: '/imagens/produtos/57/foto.jpeg',
    images: ['/imagens/produtos/57/foto.jpeg'],
  },
  {
    id: 58,
    name: 'Tornozeleira elos pingo de luz',
    category: 'Tornozeleiras',
    price: 74.99,
    description: '',
    image: '/imagens/produtos/58/foto.jpeg',
    images: ['/imagens/produtos/58/foto.jpeg'],
  },
  {
    id: 59,
    name: 'Tornozeleira estrela e lua',
    category: 'Tornozeleiras',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/59/foto.jpeg',
    images: ['/imagens/produtos/59/foto.jpeg'],
  },
  {
    id: 60,
    name: 'Tornozeleira estrelinha',
    category: 'Tornozeleiras',
    price: 74.99,
    description: '',
    image: '/imagens/produtos/60/foto.jpeg',
    images: ['/imagens/produtos/60/foto.jpeg'],
  },
  {
    id: 62,
    name: 'Tornozeleira lua',
    category: 'Tornozeleiras',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/62/foto.jpeg',
    images: ['/imagens/produtos/62/foto.jpeg'],
  },
  {
    id: 63,
    name: 'Tornozeleira olho grego',
    category: 'Tornozeleiras',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/63/foto.jpeg',
    images: ['/imagens/produtos/63/foto.jpeg'],
  },
  {
    id: 64,
    name: 'Tornozeleira tartaruga',
    category: 'Tornozeleiras',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/64/foto.jpeg',
    images: ['/imagens/produtos/64/foto.jpeg'],
  },
  {
    id: 65,
    name: 'Tornozeleira trevo',
    category: 'Tornozeleiras',
    price: 99.99,
    description: '',
    image: '/imagens/produtos/65/foto.jpeg',
    images: ['/imagens/produtos/65/foto.jpeg'],
  },
  {
    id: 66,
    name: 'Pulseira 3x1 Infantil Masculina 3,7MM',
    category: 'Infantil',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/66/foto.jpeg',
    images: ['/imagens/produtos/66/foto.jpeg'],
  },
  {
    id: 67,
    name: 'Pulseira algemas infantil',
    category: 'Infantil',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/67/foto.jpeg',
    images: ['/imagens/produtos/67/foto.jpeg'],
  },
  {
    id: 68,
    name: 'Pulseira feminina bolinha infantil',
    category: 'Infantil',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/68/foto.jpeg',
    images: ['/imagens/produtos/68/foto.jpeg'],
  },
  {
    id: 69,
    name: 'Pulseira infantil baby masculina Piastrine + plaquinha pra gravação',
    category: 'Infantil',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/69/foto.jpeg',
    images: ['/imagens/produtos/69/foto.jpeg'],
  },
  {
    id: 70,
    name: 'Pulseira infantil feminina 2 fios',
    category: 'Infantil',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/70/foto.jpeg',
    images: ['/imagens/produtos/70/foto.jpeg'],
  },
  {
    id: 71,
    name: 'Pulseira infantil girassol',
    category: 'Infantil',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/71/foto.jpeg',
    images: ['/imagens/produtos/71/foto.jpeg'],
  },
  {
    id: 72,
    name: 'Pulseira infantil Piastrine 3MM',
    category: 'Infantil',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/72/foto.jpeg',
    images: ['/imagens/produtos/72/foto.jpeg'],
  },
  {
    id: 73,
    name: 'Pulseira infantil tijolinho',
    category: 'Infantil',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/73/foto.jpeg',
    images: ['/imagens/produtos/73/foto.jpeg'],
  },
  {
    id: 74,
    name: 'Pulseira pingo de luz infantil feminina',
    category: 'Infantil',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/74/foto.jpeg',
    images: ['/imagens/produtos/74/foto.jpeg'],
  },
  {
    id: 75,
    name: 'Brinco baby tarraxa borboleta',
    category: 'Infantil',
    price: 34.99,
    description: '',
    image: '/imagens/produtos/75/foto.jpeg',
    images: ['/imagens/produtos/75/foto.jpeg'],
  },
  {
    id: 77,
    name: 'Brinco baby tarraxa quadrada',
    category: 'Infantil',
    price: 34.99,
    description: '',
    image: '/imagens/produtos/77/foto.jpeg',
    images: ['/imagens/produtos/77/foto.jpeg'],
  },
  {
    id: 78,
    name: 'Corrente 1,3MM 70CM',
    category: 'Peças Masculinas',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/78/foto.webp',
    images: ['/imagens/produtos/78/foto.webp'],
  },
  {
    id: 79,
    name: 'Corrente 2MM 60CM +Pingente',
    category: 'Peças Masculinas',
    price: 229.99,
    description: '',
    image: '/imagens/produtos/79/foto.webp',
    images: ['/imagens/produtos/79/foto.webp'],
  },
  {
    id: 80,
    name: 'Corrente 3x1 60CM 4,3MM',
    category: 'Peças Masculinas',
    price: 379.99,
    description: '',
    image: '/imagens/produtos/80/foto.webp',
    images: ['/imagens/produtos/80/foto.webp'],
  },
  {
    id: 81,
    name: 'Corrente 3x1 60Cm 3,5MM',
    category: 'Peças Masculinas',
    price: 339.99,
    description: '',
    image: '/imagens/produtos/81/foto.webp',
    images: ['/imagens/produtos/81/foto.webp'],
  },
  {
    id: 82,
    name: 'Corrente 60CM 2MM + pingente Pai Meu Herói',
    category: 'Peças Masculinas',
    price: 229.99,
    description: '',
    image: '/imagens/produtos/82/foto.webp',
    images: ['/imagens/produtos/82/foto.webp'],
  },
  {
    id: 83,
    name: 'Corrente Groumet dupla 3,3MM 50CM',
    category: 'Peças Masculinas',
    price: 479.99,
    description: '',
    image: '/imagens/produtos/83/foto.webp',
    images: ['/imagens/produtos/83/foto.webp'],
  },
  {
    id: 84,
    name: 'Corrente Piastrine 2MM 60CM + Pingente',
    category: 'Peças Masculinas',
    price: 229.99,
    description: '',
    image: '/imagens/produtos/84/foto.webp',
    images: ['/imagens/produtos/84/foto.webp'],
  },
  {
    id: 85,
    name: 'Corrente tijolinho 60 CM 3,3MM',
    category: 'Peças Masculinas',
    price: 379.99,
    description: '',
    image: '/imagens/produtos/85/foto.webp',
    images: ['/imagens/produtos/85/foto.webp'],
  },
  {
    id: 86,
    name: 'Corrente 3,3MM Elo Português + Pingente 60CM',
    category: 'Peças Masculinas',
    price: 259.99,
    description: '',
    image: '/imagens/produtos/86/corrente-3-3mm-elo-portugues-pingente-60cm.webp',
    images: ['/imagens/produtos/86/corrente-3-3mm-elo-portugues-pingente-60cm.webp'],
  },
  {
    id: 87,
    name: 'Corrente 3x1 + Pingente 2,3MM 70CM',
    category: 'Peças Masculinas',
    price: 349.99,
    description: '',
    image: '/imagens/produtos/87/corrente-3x1-pingente-2-3mm-70cm.webp',
    images: ['/imagens/produtos/87/corrente-3x1-pingente-2-3mm-70cm.webp'],
  },
  {
    id: 88,
    name: 'Corrente Groumet Duplo + Pingente 70 CM 3,3MM',
    category: 'Peças Masculinas',
    price: 399.99,
    description: '',
    image: '/imagens/produtos/88/corrente-groumet-duplo-pingente-70-cm-3-3mm.webp',
    images: ['/imagens/produtos/88/corrente-groumet-duplo-pingente-70-cm-3-3mm.webp'],
  },
  {
    id: 89,
    name: 'Colar Flor Cravejada',
    category: 'Pulseiras',
    price: 179.99,
    description: '',
    image: '/imagens/produtos/89/foto.jpeg',
    images: ['/imagens/produtos/89/foto.jpeg'],
  },
  {
    id: 90,
    name: 'Colar Pipoca 3,3MM 40 CM Pingente Coração Cravejado',
    category: 'Pulseiras',
    price: 239.99,
    description: '',
    image: '/imagens/produtos/90/foto.jpeg',
    images: ['/imagens/produtos/90/foto.jpeg'],
  },
  {
    id: 91,
    name: 'Colar Coração Vazado Cravejado',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/91/foto.jpeg',
    images: ['/imagens/produtos/91/foto.jpeg'],
  },
  {
    id: 92,
    name: 'Colar Círculo Inspiração Tiffany&Co',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/92/foto.jpeg',
    images: ['/imagens/produtos/92/foto.jpeg'],
  },
  {
    id: 93,
    name: 'Colar Trevo',
    category: 'Pulseiras',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/93/foto.jpeg',
    images: ['/imagens/produtos/93/foto.jpeg'],
  },
  {
    id: 94,
    name: 'Pulseira Rivieira Coração Cravejado Regulável',
    category: 'Pulseiras',
    price: 219.99,
    description: '',
    image: '/imagens/produtos/94/foto.jpeg',
    images: ['/imagens/produtos/94/foto.jpeg'],
  },
  {
    id: 95,
    name: 'Colar 45 cm Pingente Coração',
    category: 'Pulseiras',
    price: 169.99,
    description: '',
    image: '/imagens/produtos/95/foto.jpeg',
    images: ['/imagens/produtos/95/foto.jpeg'],
  },
  {
    id: 96,
    name: 'Colar Cadeado Cravejado',
    category: 'Pulseiras',
    price: 189.99,
    description: '',
    image: '/imagens/produtos/96/foto.jpeg',
    images: ['/imagens/produtos/96/foto.jpeg'],
  },
  {
    id: 97,
    name: 'Colar Duplo 45 cm',
    category: 'Pulseiras',
    price: 179.99,
    description: '',
    image: '/imagens/produtos/97/foto.jpeg',
    images: ['/imagens/produtos/97/foto.jpeg'],
  },
  {
    id: 98,
    name: 'Colar Duplo Maozinha',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/98/foto.jpeg',
    images: ['/imagens/produtos/98/foto.jpeg'],
  },
  {
    id: 99,
    name: 'Colar Inspiração Pandora 50 cm',
    category: 'Pulseiras',
    price: 169.99,
    description: '',
    image: '/imagens/produtos/99/foto.jpeg',
    images: ['/imagens/produtos/99/foto.jpeg'],
  },
  {
    id: 100,
    name: 'Conjunto Trevo - Colar, Brinco, Pulseira e Anel',
    category: 'Pulseiras',
    price: 639.96,
    description: '',
    image: '/imagens/produtos/100/foto.jpeg',
    images: ['/imagens/produtos/100/foto.jpeg'],
  },
  {
    id: 101,
    name: 'Pulseira 3x1 10MM',
    category: 'Peças Masculinas',
    price: 449.99,
    description: '',
    image: '/imagens/produtos/101/foto.webp',
    images: ['/imagens/produtos/101/foto.webp'],
  },
  {
    id: 102,
    name: 'Pulseira 3x1 11,5MM',
    category: 'Peças Masculinas',
    price: 549.99,
    description: '',
    image: '/imagens/produtos/102/foto.webp',
    images: ['/imagens/produtos/102/foto.webp'],
  },
  {
    id: 103,
    name: 'Pulseira Groumet 10 MM Fecho Gaveta',
    category: 'Peças Masculinas',
    price: 699.99,
    description: '',
    image: '/imagens/produtos/103/foto.webp',
    images: ['/imagens/produtos/103/foto.webp'],
  },
  {
    id: 104,
    name: 'Pulseira Groumet 8,5MM Fecho Gaveta',
    category: 'Peças Masculinas',
    price: 549.99,
    description: '',
    image: '/imagens/produtos/104/foto.webp',
    images: ['/imagens/produtos/104/foto.webp'],
  },
  {
    id: 105,
    name: 'Colar 3 Meninas',
    category: 'Pulseiras',
    price: 179.99,
    description: '',
    image: '/imagens/produtos/105/foto.webp',
    images: ['/imagens/produtos/105/foto.webp'],
  },
  {
    id: 106,
    name: 'Colar com pedra cravejado',
    category: 'Pulseiras',
    price: 199.99,
    description: '',
    image: '/imagens/produtos/106/foto.webp',
    images: ['/imagens/produtos/106/foto.webp'],
  },
  {
    id: 107,
    name: 'Colar coração cravejado',
    category: 'Pulseiras',
    price: 189.99,
    description: '',
    image: '/imagens/produtos/107/foto.webp',
    images: ['/imagens/produtos/107/foto.webp'],
  },
  {
    id: 108,
    name: 'Colar coração cravejado colorido',
    category: 'Pulseiras',
    price: 169.99,
    description: '',
    image: '/imagens/produtos/108/foto.webp',
    images: ['/imagens/produtos/108/foto.webp'],
  },
  {
    id: 109,
    name: 'Colar Gota',
    category: 'Pulseiras',
    price: 189.99,
    description: '',
    image: '/imagens/produtos/109/foto.webp',
    images: ['/imagens/produtos/109/foto.webp'],
  },
  {
    id: 110,
    name: 'Colar veneziana cruz',
    category: 'Pulseiras',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/110/foto.webp',
    images: ['/imagens/produtos/110/foto.webp'],
  },
  {
    id: 111,
    name: 'Corrente 3x1 3,5MM 60CM + Pingente',
    category: 'Peças Masculinas',
    price: 349.99,
    description: '',
    image: '/imagens/produtos/111/foto.webp',
    images: ['/imagens/produtos/111/foto.webp'],
  },
  {
    id: 112,
    name: 'Corrente Groumet 2MM60CM + Pingente',
    category: 'Peças Masculinas',
    price: 229.99,
    description: '',
    image: '/imagens/produtos/112/foto.webp',
    images: ['/imagens/produtos/112/foto.webp'],
  },
  {
    id: 113,
    name: 'Corrente Tijolinho + Pingente Time 3,5MM 60 CM',
    category: 'Peças Masculinas',
    price: 379.99,
    description: '',
    image: '/imagens/produtos/113/foto.webp',
    images: ['/imagens/produtos/113/foto.webp'],
  },
  {
    id: 114,
    name: 'Corrente Transilin 2MM 60 CM + Pingente Corinthians',
    category: 'Peças Masculinas',
    price: 339.99,
    description: '',
    image: '/imagens/produtos/114/foto.webp',
    images: ['/imagens/produtos/114/foto.webp'],
  },
  {
    id: 115,
    name: 'Argola coração 5,5CM',
    category: 'Brincos',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/115/foto.webp',
    images: ['/imagens/produtos/115/foto.webp'],
  },
  {
    id: 116,
    name: 'Argola lisa',
    category: 'Brincos',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/116/foto.webp',
    images: ['/imagens/produtos/116/foto.webp'],
  },
  {
    id: 117,
    name: 'Argola torcida 5CM',
    category: 'Brincos',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/117/foto.webp',
    images: ['/imagens/produtos/117/foto.webp'],
  },
  {
    id: 118,
    name: 'Argola torcida 7,5 CM',
    category: 'Brincos',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/118/foto.webp',
    images: ['/imagens/produtos/118/foto.webp'],
  },
  {
    id: 119,
    name: 'Argola torcida 7,7CM',
    category: 'Brincos',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/119/foto.webp',
    images: ['/imagens/produtos/119/foto.webp'],
  },
  {
    id: 120,
    name: 'Brinco 8MM',
    category: 'Brincos',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/120/foto.webp',
    images: ['/imagens/produtos/120/foto.webp'],
  },
  {
    id: 121,
    name: 'Brinco argola Infinito',
    category: 'Brincos',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/121/foto.webp',
    images: ['/imagens/produtos/121/foto.webp'],
  },
  {
    id: 122,
    name: 'Brinco argola coração fino',
    category: 'Brincos',
    price: 49.99,
    description: '',
    image: '/imagens/produtos/122/foto.webp',
    images: ['/imagens/produtos/122/foto.webp'],
  },
  {
    id: 123,
    name: 'Brinco argola coração',
    category: 'Brincos',
    price: 39.99,
    description: '',
    image: '/imagens/produtos/123/foto.webp',
    images: ['/imagens/produtos/123/foto.webp'],
  },
  {
    id: 124,
    name: 'Brinco argola detalhe pedra rosa',
    category: 'Brincos',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/124/foto.webp',
    images: ['/imagens/produtos/124/foto.webp'],
  },
  {
    id: 125,
    name: 'Brinco argola flor',
    category: 'Brincos',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/125/foto.webp',
    images: ['/imagens/produtos/125/foto.webp'],
  },
  {
    id: 126,
    name: 'Brinco argola transado',
    category: 'Brincos',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/126/foto.webp',
    images: ['/imagens/produtos/126/foto.webp'],
  },
  {
    id: 127,
    name: 'Brinco bola 10MM',
    category: 'Brincos',
    price: 99.99,
    description: '',
    image: '/imagens/produtos/127/foto.webp',
    images: ['/imagens/produtos/127/foto.webp'],
  },
  {
    id: 128,
    name: 'Brinco Borboleta inspiração Pandora',
    category: 'Brincos',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/128/foto.webp',
    images: ['/imagens/produtos/128/foto.webp'],
  },
  {
    id: 129,
    name: 'Brinco coração cravejado',
    category: 'Brincos',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/129/foto.webp',
    images: ['/imagens/produtos/129/foto.webp'],
  },
  {
    id: 130,
    name: 'Brinco Coração Inspiração Pandora',
    category: 'Brincos',
    price: 99.99,
    description: '',
    image: '/imagens/produtos/130/foto.webp',
    images: ['/imagens/produtos/130/foto.webp'],
  },
  {
    id: 131,
    name: 'Brinco curvado inspiração Pandora',
    category: 'Brincos',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/131/foto.webp',
    images: ['/imagens/produtos/131/foto.webp'],
  },
  {
    id: 132,
    name: 'Brinco Gota zircônia',
    category: 'Brincos',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/132/foto.webp',
    images: ['/imagens/produtos/132/foto.webp'],
  },
  {
    id: 133,
    name: 'Brinco lua estrela',
    category: 'Brincos',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/133/foto.webp',
    images: ['/imagens/produtos/133/foto.webp'],
  },
  {
    id: 134,
    name: 'Brinco Mão estrela',
    category: 'Brincos',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/134/foto.webp',
    images: ['/imagens/produtos/134/foto.webp'],
  },
  {
    id: 135,
    name: 'Brinco pedra azul',
    category: 'Brincos',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/135/foto.webp',
    images: ['/imagens/produtos/135/foto.webp'],
  },
  {
    id: 136,
    name: 'Brinco Pedra verde',
    category: 'Brincos',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/136/foto.webp',
    images: ['/imagens/produtos/136/foto.webp'],
  },
  {
    id: 137,
    name: 'Brinco Redondo Inspiração Pandora',
    category: 'Brincos',
    price: 129.99,
    description: '',
    image: '/imagens/produtos/137/foto.webp',
    images: ['/imagens/produtos/137/foto.webp'],
  },
  {
    id: 138,
    name: 'Brinco trevo lisa',
    category: 'Brincos',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/138/foto.webp',
    images: ['/imagens/produtos/138/foto.webp'],
  },
  {
    id: 139,
    name: 'Brinco trevo longo',
    category: 'Brincos',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/139/foto.webp',
    images: ['/imagens/produtos/139/foto.webp'],
  },
  {
    id: 140,
    name: 'Brinco Trevo',
    category: 'Brincos',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/140/foto.webp',
    images: ['/imagens/produtos/140/foto.webp'],
  },
  {
    id: 141,
    name: 'Brinco Urso Inspiração Pandora',
    category: 'Brincos',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/141/foto.webp',
    images: ['/imagens/produtos/141/foto.webp'],
  },
  {
    id: 142,
    name: 'Mini argolinha',
    category: 'Brincos',
    price: 79.90,
    description: '',
    image: '/imagens/produtos/142/foto.webp',
    images: ['/imagens/produtos/142/foto.webp'],
  },
  {
    id: 146,
    name: 'Brinco inspiração Virgínia 6-10MM',
    category: 'Brincos',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/146/foto.webp',
    images: ['/imagens/produtos/146/foto.webp'],
  },
  {
    id: 147,
    name: 'Brinco Inspiração Virgínia coração',
    category: 'Brincos',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/147/foto.webp',
    images: ['/imagens/produtos/147/foto.webp'],
  },
  {
    id: 240,
    name: 'Argola Coração 5MM',
    category: 'Brincos',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/240/foto.jpeg',
    images: ['/imagens/produtos/240/foto.jpeg'],
  },
  {
    id: 241,
    name: 'Brinco Argola Cravejada Rosa',
    category: 'Brincos',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/241/foto.jpeg',
    images: ['/imagens/produtos/241/foto.jpeg'],
  },
  {
    id: 242,
    name: 'Brinco Corrente Coração',
    category: 'Brincos',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/242/foto.jpeg',
    images: ['/imagens/produtos/242/foto.jpeg'],
  },
  {
    id: 243,
    name: 'Brinco Coração 6-10',
    category: 'Brincos',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/243/foto.jpeg',
    images: ['/imagens/produtos/243/foto.jpeg'],
  },
  {
    id: 244,
    name: 'Brinco Redondo 6-10MM',
    category: 'Brincos',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/244/foto.jpeg',
    images: ['/imagens/produtos/244/foto.jpeg'],
  },
  {
    id: 148,
    name: 'Anel 14 18 detalhe simples',
    category: 'Anéis',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/148/foto.webp',
    images: ['/imagens/produtos/148/foto.webp'],
  },
  {
    id: 149,
    name: 'Anel 2 fases N.19',
    category: 'Anéis',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/149/foto.webp',
    images: ['/imagens/produtos/149/foto.webp'],
  },
  {
    id: 150,
    name: 'Anel coração todo cravejado N. 15',
    category: 'Anéis',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/150/foto.webp',
    images: ['/imagens/produtos/150/foto.webp'],
  },
  {
    id: 151,
    name: 'Anel curvado cravejado N. 17',
    category: 'Anéis',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/151/foto.webp',
    images: ['/imagens/produtos/151/foto.webp'],
  },
  {
    id: 152,
    name: 'Anel detalhes na zircônia fino',
    category: 'Anéis',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/152/foto.webp',
    images: ['/imagens/produtos/152/foto.webp'],
  },
  {
    id: 153,
    name: 'Anel inspiração Cartier N.18',
    category: 'Anéis',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/153/foto.webp',
    images: ['/imagens/produtos/153/foto.webp'],
  },
  {
    id: 154,
    name: 'Anel inspiração Pandora 2 coração N. 19',
    category: 'Anéis',
    price: 99.99,
    description: '',
    image: '/imagens/produtos/154/foto.webp',
    images: ['/imagens/produtos/154/foto.webp'],
  },
  {
    id: 155,
    name: 'Anel inspiração Pandora laço N. 20',
    category: 'Anéis',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/155/foto.webp',
    images: ['/imagens/produtos/155/foto.webp'],
  },
  {
    id: 156,
    name: 'Anel inspiração Pandora N.15',
    category: 'Anéis',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/156/foto.webp',
    images: ['/imagens/produtos/156/foto.webp'],
  },
  {
    id: 157,
    name: 'Anel inspiração Tiffany&Co coração azul N.18',
    category: 'Anéis',
    price: 99.99,
    description: '',
    image: '/imagens/produtos/157/foto.webp',
    images: ['/imagens/produtos/157/foto.webp'],
  },
  {
    id: 158,
    name: 'Anel inspiração Tiffany&Co coração N. 17',
    category: 'Anéis',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/158/foto.webp',
    images: ['/imagens/produtos/158/foto.webp'],
  },
  {
    id: 159,
    name: 'Anel love N.15',
    category: 'Anéis',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/159/foto.webp',
    images: ['/imagens/produtos/159/foto.webp'],
  },
  {
    id: 160,
    name: 'Anel pedraria 18',
    category: 'Anéis',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/160/foto.webp',
    images: ['/imagens/produtos/160/foto.webp'],
  },
  {
    id: 161,
    name: 'Anel Quadrado detalhes laterais zircônia N. 20',
    category: 'Anéis',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/161/foto.webp',
    images: ['/imagens/produtos/161/foto.webp'],
  },
  {
    id: 162,
    name: 'Anel quadrado regulável',
    category: 'Anéis',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/162/foto.webp',
    images: ['/imagens/produtos/162/foto.webp'],
  },
  {
    id: 163,
    name: 'Anel regulável 2 Cravejado flor',
    category: 'Anéis',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/163/foto.webp',
    images: ['/imagens/produtos/163/foto.webp'],
  },
  {
    id: 164,
    name: 'Anel regulável flor',
    category: 'Anéis',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/164/foto.webp',
    images: ['/imagens/produtos/164/foto.webp'],
  },
  {
    id: 165,
    name: 'Anel regulável flor e bola',
    category: 'Anéis',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/165/foto.webp',
    images: ['/imagens/produtos/165/foto.webp'],
  },
  {
    id: 166,
    name: 'Anel regulável infinito',
    category: 'Anéis',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/166/foto.webp',
    images: ['/imagens/produtos/166/foto.webp'],
  },
  {
    id: 167,
    name: 'Anel regulável simples',
    category: 'Anéis',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/167/foto.webp',
    images: ['/imagens/produtos/167/foto.webp'],
  },
  {
    id: 168,
    name: 'Anel solitário Cravejado N. 20',
    category: 'Anéis',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/168/foto.webp',
    images: ['/imagens/produtos/168/foto.webp'],
  },
  {
    id: 169,
    name: 'Anel transados cravejado N. 14',
    category: 'Anéis',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/169/foto.webp',
    images: ['/imagens/produtos/169/foto.webp'],
  },
  {
    id: 170,
    name: 'Anel Trevo 16 e 18',
    category: 'Anéis',
    price: 109.99,
    description: '',
    image: '/imagens/produtos/170/foto.webp',
    images: ['/imagens/produtos/170/foto.webp'],
  },
  {
    id: 171,
    name: 'Anel Triângulo N. 20',
    category: 'Anéis',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/171/foto.webp',
    images: ['/imagens/produtos/171/foto.webp'],
  },
  {
    id: 172,
    name: 'Anel Solitário cravejado N. 20',
    category: 'Anéis',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/172/foto.webp',
    images: ['/imagens/produtos/172/foto.webp'],
  },
  {
    id: 174,
    name: 'Anel regulável flor',
    category: 'Anéis',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/174/foto.webp',
    images: ['/imagens/produtos/174/foto.webp'],
  },
  {
    id: 175,
    name: 'Anel regulável flor detalhes bolinha',
    category: 'Anéis',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/175/foto.webp',
    images: ['/imagens/produtos/175/foto.webp'],
  },
  {
    id: 176,
    name: 'Anel regulável pingo de luz',
    category: 'Anéis',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/176/foto.webp',
    images: ['/imagens/produtos/176/foto.webp'],
  },
  {
    id: 177,
    name: 'Anel regulável três fases',
    category: 'Anéis',
    price: 79.99,
    description: '',
    image: '/imagens/produtos/177/foto.webp',
    images: ['/imagens/produtos/177/foto.webp'],
  },
  {
    id: 173,
    name: 'Brinco coração Cravejado',
    category: 'Brincos',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/173/foto.webp',
    images: ['/imagens/produtos/173/foto.webp'],
  },
  {
    id: 178,
    name: 'Colar Cruz',
    category: 'Pulseiras',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/178/foto.webp',
    images: ['/imagens/produtos/178/foto.webp'],
  },
  {
    id: 179,
    name: 'Pulseira Pandora Fecho Cravejado',
    category: 'Pulseiras',
    price: 289.99,
    description: '',
    image: '/imagens/produtos/179/foto.webp',
    images: ['/imagens/produtos/179/foto.webp'],
  },
  {
    id: 180,
    name: 'Pulseira Pandora Fecho Liso',
    category: 'Pulseiras',
    price: 269.99,
    description: '',
    image: '/imagens/produtos/180/foto.webp',
    images: ['/imagens/produtos/180/foto.webp'],
  },
  {
    id: 181,
    name: 'Conjunto Borboleta Cravejado 40CM',
    category: 'Conjuntos',
    price: 209.99,
    description: '',
    image: '/imagens/produtos/181/foto.webp',
    images: ['/imagens/produtos/181/foto.webp'],
  },
  {
    id: 182,
    name: 'Conjunto Coração 10MM 40CM',
    category: 'Conjuntos',
    price: 164.99,
    description: '',
    image: '/imagens/produtos/182/foto.webp',
    images: ['/imagens/produtos/182/foto.webp'],
  },
  {
    id: 183,
    name: 'Conjunto Cravejado Montado 45CM + Extensor',
    category: 'Conjuntos',
    price: 289.99,
    description: '',
    image: '/imagens/produtos/183/foto.webp',
    images: ['/imagens/produtos/183/foto.webp'],
  },
  {
    id: 184,
    name: 'Conjunto Flor Cravejado 40CM',
    category: 'Conjuntos',
    price: 219.99,
    description: '',
    image: '/imagens/produtos/184/foto.webp',
    images: ['/imagens/produtos/184/foto.webp'],
  },
  {
    id: 186,
    name: 'Conjunto Flor Redondo Cravejado Colar Rabo de Rato 1MM 40CM',
    category: 'Conjuntos',
    price: 259.99,
    description: '',
    image: '/imagens/produtos/186/foto.webp',
    images: ['/imagens/produtos/186/foto.webp'],
  },
  {
    id: 187,
    name: 'Conjunto Flor Zircônias 40CM',
    category: 'Conjuntos',
    price: 229.99,
    description: '',
    image: '/imagens/produtos/187/foto.webp',
    images: ['/imagens/produtos/187/foto.webp'],
  },
  {
    id: 188,
    name: 'Conjunto Gota Cravejado 45CM + Extensor',
    category: 'Conjuntos',
    price: 259.99,
    description: '',
    image: '/imagens/produtos/188/foto.webp',
    images: ['/imagens/produtos/188/foto.webp'],
  },
  {
    id: 189,
    name: 'Conjunto Leque Cravejado 40CM',
    category: 'Conjuntos',
    price: 219.99,
    description: '',
    image: '/imagens/produtos/189/foto.webp',
    images: ['/imagens/produtos/189/foto.webp'],
  },
  {
    id: 190,
    name: 'Conjunto Redondo 10MM 40CM',
    category: 'Conjuntos',
    price: 164.99,
    description: '',
    image: '/imagens/produtos/190/foto.webp',
    images: ['/imagens/produtos/190/foto.webp'],
  },
  {
    id: 191,
    name: 'Conjunto Redondo Verde 45CM + Extensor',
    category: 'Conjuntos',
    price: 209.99,
    description: '',
    image: '/imagens/produtos/191/foto.webp',
    images: ['/imagens/produtos/191/foto.webp'],
  },
  {
    id: 194,
    name: 'Conjunto Flor Cravejado Botão Lilás 40CM',
    category: 'Conjuntos',
    price: 189.99,
    description: '',
    image: '/imagens/produtos/194/foto.jpeg',
    images: ['/imagens/produtos/194/foto.jpeg'],
  },
  {
    id: 195,
    name: 'Conjunto Pedra Verde Detalhes Zircônia 45CM',
    category: 'Conjuntos',
    price: 209.99,
    description: '',
    image: '/imagens/produtos/195/foto.jpeg',
    images: ['/imagens/produtos/195/foto.jpeg'],
  },
  {
    id: 238,
    name: 'Conjunto Pérola',
    category: 'Conjuntos',
    price: 189.99,
    description: '',
    image: '/imagens/produtos/238/foto.jpeg',
    images: ['/imagens/produtos/238/foto.jpeg'],
  },
  {
    id: 239,
    name: 'Conjunto Pingo de Luz',
    category: 'Conjuntos',
    price: 84.99,
    description: '',
    image: '/imagens/produtos/239/foto.jpeg',
    images: ['/imagens/produtos/239/foto.jpeg'],
  },
  {
    id: 196,
    name: 'Pulseira Coração Vazado na Micro Zircônia Cristal',
    category: 'Pulseiras',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/196/foto.jpeg',
    images: ['/imagens/produtos/196/foto.jpeg'],
  },
  {
    id: 197,
    name: 'Pulseira de Bolinha Inspiração Pandora',
    category: 'Pulseiras',
    price: 189.90,
    description: '',
    image: '/imagens/produtos/197/foto.jpeg',
    images: ['/imagens/produtos/197/foto.jpeg'],
  },
  {
    id: 198,
    name: 'Pulseira em Gotas na Zircônia Rosa Claro',
    category: 'Pulseiras',
    price: 179.99,
    description: '',
    image: '/imagens/produtos/198/foto.jpeg',
    images: ['/imagens/produtos/198/foto.jpeg'],
  },
  {
    id: 199,
    name: 'Pulseira Flor na Renda Italiana',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/199/foto.jpeg',
    images: ['/imagens/produtos/199/foto.jpeg'],
  },
  {
    id: 200,
    name: 'Pulseira Infinito na Micro Zircônia',
    category: 'Pulseiras',
    price: 99.99,
    description: '',
    image: '/imagens/produtos/200/foto.jpeg',
    images: ['/imagens/produtos/200/foto.jpeg'],
  },
  {
    id: 201,
    name: 'Pulseira Laço na Micro Zircônia',
    category: 'Pulseiras',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/201/foto.jpeg',
    images: ['/imagens/produtos/201/foto.jpeg'],
  },
  {
    id: 202,
    name: 'Pulseira Toda em Flor na Zircônia',
    category: 'Pulseiras',
    price: 239.99,
    description: '',
    image: '/imagens/produtos/202/foto.jpeg',
    images: ['/imagens/produtos/202/foto.jpeg'],
  },
  {
    id: 203,
    name: 'Pulseira Trevo na Renda Italiana',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/203/foto.jpeg',
    images: ['/imagens/produtos/203/foto.jpeg'],
  },
  {
    id: 204,
    name: 'Chocker Feminina 3x1 35 CM',
    category: 'Pulseiras',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/204/foto.jpeg',
    images: ['/imagens/produtos/204/foto.jpeg'],
  },
  {
    id: 205,
    name: 'Chocker Feminina Gota',
    category: 'Pulseiras',
    price: 129.99,
    description: '',
    image: '/imagens/produtos/205/foto.jpeg',
    images: ['/imagens/produtos/205/foto.jpeg'],
  },
  {
    id: 206,
    name: 'Chocker Feminina Groumet 35CM',
    category: 'Pulseiras',
    price: 239.99,
    description: '',
    image: '/imagens/produtos/206/foto.jpeg',
    images: ['/imagens/produtos/206/foto.jpeg'],
  },
  {
    id: 207,
    name: 'Colar 2 Fios 40CM',
    category: 'Pulseiras',
    price: 219.99,
    description: '',
    image: '/imagens/produtos/207/foto.jpeg',
    images: ['/imagens/produtos/207/foto.jpeg'],
  },
  {
    id: 208,
    name: 'Colar 3 Fios',
    category: 'Pulseiras',
    price: 299.99,
    description: '',
    image: '/imagens/produtos/208/foto.jpeg',
    images: ['/imagens/produtos/208/foto.jpeg'],
  },
  {
    id: 209,
    name: 'Colar 5 Coração',
    category: 'Pulseiras',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/209/foto.jpeg',
    images: ['/imagens/produtos/209/foto.jpeg'],
  },
  {
    id: 210,
    name: 'Colar 6 Fios',
    category: 'Pulseiras',
    price: 549.99,
    description: '',
    image: '/imagens/produtos/210/foto.jpeg',
    images: ['/imagens/produtos/210/foto.jpeg'],
  },
  {
    id: 211,
    name: 'Colar Bolinha',
    category: 'Pulseiras',
    price: 179.99,
    description: '',
    image: '/imagens/produtos/211/foto.jpeg',
    images: ['/imagens/produtos/211/foto.jpeg'],
  },
  {
    id: 212,
    name: 'Colar Coração Lilás',
    category: 'Pulseiras',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/212/foto.jpeg',
    images: ['/imagens/produtos/212/foto.jpeg'],
  },
  {
    id: 213,
    name: 'Colar Elo 3MM 40CM + Pingente',
    category: 'Pulseiras',
    price: 239.99,
    description: '',
    image: '/imagens/produtos/213/foto.jpeg',
    images: ['/imagens/produtos/213/foto.jpeg'],
  },
  {
    id: 214,
    name: 'Colar Elo Menina 40 CM',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/214/foto.jpeg',
    images: ['/imagens/produtos/214/foto.jpeg'],
  },
  {
    id: 215,
    name: 'Colar Esteira 2,2MM Pingente Trevo Cravejado',
    category: 'Pulseiras',
    price: 239.99,
    description: '',
    image: '/imagens/produtos/215/foto.jpeg',
    images: ['/imagens/produtos/215/foto.jpeg'],
  },
  {
    id: 216,
    name: 'Colar Menino 40 CM',
    category: 'Pulseiras',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/216/foto.jpeg',
    images: ['/imagens/produtos/216/foto.jpeg'],
  },
  {
    id: 217,
    name: 'Colar Nossa Senhora Aparecida 45CM',
    category: 'Pulseiras',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/217/foto.jpeg',
    images: ['/imagens/produtos/217/foto.jpeg'],
  },
  {
    id: 218,
    name: 'Colar Nossa Senhora Aparecida Cravejada',
    category: 'Pulseiras',
    price: 179.99,
    description: '',
    image: '/imagens/produtos/218/foto.jpeg',
    images: ['/imagens/produtos/218/foto.jpeg'],
  },
  {
    id: 219,
    name: 'Colar Pipoca Coração Partido 2MM 45CM',
    category: 'Pulseiras',
    price: 239.99,
    description: '',
    image: '/imagens/produtos/219/foto.jpeg',
    images: ['/imagens/produtos/219/foto.jpeg'],
  },
  {
    id: 220,
    name: 'Colar Pingo de Luz',
    category: 'Pulseiras',
    price: 59.99,
    description: '',
    image: '/imagens/produtos/220/foto.jpeg',
    images: ['/imagens/produtos/220/foto.jpeg'],
  },
  {
    id: 221,
    name: 'Gravata Pipoca',
    category: 'Pulseiras',
    price: 129.99,
    description: '',
    image: '/imagens/produtos/221/foto.jpeg',
    images: ['/imagens/produtos/221/foto.jpeg'],
  },
  {
    id: 222,
    name: 'Gravatinha Borboleta',
    category: 'Pulseiras',
    price: 159.99,
    description: '',
    image: '/imagens/produtos/222/foto.jpeg',
    images: ['/imagens/produtos/222/foto.jpeg'],
  },
  {
    id: 223,
    name: 'Corrente Groumet 1,7MM 70CM + Pingente',
    category: 'Peças Masculinas',
    price: 219.99,
    description: '',
    image: '/imagens/produtos/223/foto.jpeg',
    images: ['/imagens/produtos/223/foto.jpeg'],
  },
  {
    id: 224,
    name: 'Corrente Groumet 1,7MM 70CM + Pingente São Bento',
    category: 'Peças Masculinas',
    price: 229.90,
    description: '',
    image: '/imagens/produtos/224/foto.jpeg',
    images: ['/imagens/produtos/224/foto.jpeg'],
  },
  {
    id: 225,
    name: 'Pulseira Groumet Dupla Masculina 3,3MM',
    category: 'Peças Masculinas',
    price: 169.99,
    description: '',
    image: '/imagens/produtos/225/foto.jpeg',
    images: ['/imagens/produtos/225/foto.jpeg'],
  },
  {
    id: 226,
    name: 'Pulseira Groumet Dupla Masculina 3MM',
    category: 'Peças Masculinas',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/226/foto.jpeg',
    images: ['/imagens/produtos/226/foto.jpeg'],
  },
  {
    id: 227,
    name: 'Pulseira Masculina 3x1 2MM',
    category: 'Peças Masculinas',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/227/foto.jpeg',
    images: ['/imagens/produtos/227/foto.jpeg'],
  },
  {
    id: 228,
    name: 'Pulseira Masculina Groumet 2,8MM',
    category: 'Peças Masculinas',
    price: 99.99,
    description: '',
    image: '/imagens/produtos/228/foto.jpeg',
    images: ['/imagens/produtos/228/foto.jpeg'],
  },
  {
    id: 229,
    name: 'Pulseira Masculina Groumet Dupla 2,5MM',
    category: 'Peças Masculinas',
    price: 129.99,
    description: '',
    image: '/imagens/produtos/229/foto.jpeg',
    images: ['/imagens/produtos/229/foto.jpeg'],
  },
  {
    id: 230,
    name: 'Pulseira Masculina Piastrine 3,7MM',
    category: 'Peças Masculinas',
    price: 139.99,
    description: '',
    image: '/imagens/produtos/230/foto.jpeg',
    images: ['/imagens/produtos/230/foto.jpeg'],
  },
  {
    id: 231,
    name: 'Pulseira Groumet Masculina 2,5MM',
    category: 'Peças Masculinas',
    price: 89.99,
    description: '',
    image: '/imagens/produtos/231/foto.jpeg',
    images: ['/imagens/produtos/231/foto.jpeg'],
  },
  {
    id: 232,
    name: 'Pulseira Groumet Masculina 2MM',
    category: 'Peças Masculinas',
    price: 69.99,
    description: '',
    image: '/imagens/produtos/232/foto.jpeg',
    images: ['/imagens/produtos/232/foto.jpeg'],
  },
  {
    id: 233,
    name: 'Pulseira Masculina 3x1 3MM',
    category: 'Peças Masculinas',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/233/foto.jpeg',
    images: ['/imagens/produtos/233/foto.jpeg'],
  },
  {
    id: 234,
    name: 'Pulseira Masculina Cartier 2,3MM',
    category: 'Peças Masculinas',
    price: 169.99,
    description: '',
    image: '/imagens/produtos/234/foto.jpeg',
    images: ['/imagens/produtos/234/foto.jpeg'],
  },
  {
    id: 235,
    name: 'Pulseira Masculina Groumet 3MM',
    category: 'Peças Masculinas',
    price: 119.99,
    description: '',
    image: '/imagens/produtos/235/foto.jpeg',
    images: ['/imagens/produtos/235/foto.jpeg'],
  },
  {
    id: 236,
    name: 'Pulseira Masculina Piastrine 2MM',
    category: 'Peças Masculinas',
    price: 99.99,
    description: '',
    image: '/imagens/produtos/236/foto.jpeg',
    images: ['/imagens/produtos/236/foto.jpeg'],
  },
  {
    id: 237,
    name: 'Pulseira Masculina Piastrine 3MM',
    category: 'Peças Masculinas',
    price: 129.99,
    description: '',
    image: '/imagens/produtos/237/foto.jpeg',
    images: ['/imagens/produtos/237/foto.jpeg'],
  },
  {
    id: 192,
    name: 'Piercing Oferta',
    category: 'Piercing',
    price: 34.99,
    description: '',
    image: '/imagens/produtos/192/foto.webp',
    images: ['/imagens/produtos/192/foto.webp'],
  },
  {
    id: 193,
    name: 'Piercing Oferta Opção 2',
    category: 'Piercing',
    price: 34.99,
    description: '',
    image: '/imagens/produtos/193/foto.webp',
    images: ['/imagens/produtos/193/foto.webp'],
  },
]

const categories = ['Todos', 'Anéis', 'Correntes', 'Pulseiras', 'Tornozeleiras', 'Piercing', 'Brincos', 'Pingentes', 'Conjuntos', 'Infantil', 'Peças Masculinas']
const formatPrice = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/** Retorna todas as imagens de um produto (locais + fallback para URL externa) */
function getProductImages(product: Product): string[] {
  const local = (product.images ?? []).filter(Boolean)
  if (local.length > 0) return local
  return [product.image]
}

// ─── Componente: Galeria/Lightbox ────────────────────────────────────────────

function ProductGallery({
  product,
  onClose,
}: {
  product: Product
  onClose: () => void
}) {
  const allImages = getProductImages(product)
  const [current, setCurrent] = useState(0)

  const prev = useCallback(() => setCurrent((c) => (c > 0 ? c - 1 : allImages.length - 1)), [allImages.length])
  const next = useCallback(() => setCurrent((c) => (c < allImages.length - 1 ? c + 1 : 0)), [allImages.length])

  // Navegação por teclado
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose, prev, next])

  // Bloqueia scroll do body enquanto lightbox está aberto
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div className="gallery-overlay" onClick={onClose}>
      <div className="gallery-modal" onClick={(e) => e.stopPropagation()}>
        {/* Botão fechar */}
        <button className="gallery-close" onClick={onClose}>
          <X size={16} /> Fechar
        </button>

        {/* Imagem principal */}
        <div className="gallery-main">
          <img key={current} src={allImages[current]} alt={`${product.name} — foto ${current + 1}`} />

          {allImages.length > 1 && (
            <>
              <button className="gallery-nav prev" onClick={prev} aria-label="Foto anterior">
                <ChevronLeft size={20} />
              </button>
              <button className="gallery-nav next" onClick={next} aria-label="Próxima foto">
                <ChevronRight size={20} />
              </button>
              <span className="gallery-counter">{current + 1} / {allImages.length}</span>
            </>
          )}
        </div>

        {/* Informações do produto */}
        <div className="gallery-info">
          <strong>{product.name}</strong>
          {product.category} · {product.description}
        </div>

        {/* Miniaturas */}
        {allImages.length > 1 && (
          <div className="gallery-thumbs">
            {allImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Miniatura ${i + 1}`}
                className={`gallery-thumb${i === current ? ' active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Página principal ────────────────────────────────────────────────────────

// ─── Capa (Hero) com imagem, profundidade 3D e parallax ─────────────────────

function HeroCover() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0, s: 0 }
    let pointerActive = false
    let frame = 0
    const start = performance.now()

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      target.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      target.y = ((e.clientY - rect.top) / rect.height) * 2 - 1
      pointerActive = true
    }
    const onPointerLeave = () => { pointerActive = false }

    const tick = (now: number) => {
      // Sem mouse (toque) ou com o cursor fora: deriva ambiente lenta e sutil
      if (!pointerActive) {
        const t = (now - start) / 1000
        target.x = Math.sin(t * 0.35) * 0.35
        target.y = Math.cos(t * 0.27) * 0.25
      }
      const rect = el.getBoundingClientRect()
      const scroll = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1)

      current.x += (target.x - current.x) * 0.06
      current.y += (target.y - current.y) * 0.06
      current.s += (scroll - current.s) * 0.18

      el.style.setProperty('--mx', current.x.toFixed(4))
      el.style.setProperty('--my', current.y.toFixed(4))
      el.style.setProperty('--sy', current.s.toFixed(4))
      el.style.setProperty('--px', ((current.x + 1) * 50).toFixed(2) + '%')
      el.style.setProperty('--py', ((current.y + 1) * 50).toFixed(2) + '%')
      frame = requestAnimationFrame(tick)
    }

    if (finePointer) {
      el.addEventListener('pointermove', onPointerMove)
      el.addEventListener('pointerleave', onPointerLeave)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <section id="inicio" className="video-hero" ref={heroRef}>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-visual-inner">
          <img
            src="/imagens/capa/capa-anna-pratas.webp"
            srcSet="/imagens/capa/capa-anna-pratas-820.webp 820w, /imagens/capa/capa-anna-pratas.webp 1329w"
            sizes="(max-width: 700px) 100vw, 1329px"
            width={1329}
            height={977}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-sheen" />
        </div>
      </div>

      <div className="video-hero-overlay" />

      <div className="sr-only">
        <p>joias em prata 925</p>
        <h1>
          Annas Pratas
          <span> — Prata que combina com você —</span>
        </h1>
      </div>

      <div className="video-hero-content">
        <div className="video-hero-cta">
          <a href="#catalogo">
            Explorar coleção <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <div className="video-hero-scroll" aria-hidden="true">scroll</div>
    </section>
  )
}

export default function Page() {
  const [category, setCategory] = useState('Todos')
  const [cart, setCart] = useState<Record<number, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [gallery, setGallery] = useState<Product | null>(null)

  const filtered = category === 'Todos' ? products : products.filter((p) => p.category === category)

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('.catalog-section .product-card')

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cards.forEach((card) => card.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' })

    cards.forEach((card) => {
      if (!card.classList.contains('is-visible')) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [category])

  const cartItems = useMemo(() => products.filter((p) => cart[p.id]), [cart])
  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  const total = cartItems.reduce((sum, p) => sum + p.price * cart[p.id], 0)

  const changeQuantity = (id: number, change: number) =>
    setCart((c) => {
      const next = (c[id] || 0) + change
      if (next <= 0) { const copy = { ...c }; delete copy[id]; return copy }
      return { ...c, [id]: next }
    })
  const checkout = () => {
    const lines = cartItems.map((p) => `• ${p.name} — ${cart[p.id]}x — ${formatPrice(p.price)}`).join('%0A')
    window.open(`https://wa.me/556285399059?text=Olá! Gostaria de fazer um pedido:%0A%0A${lines}%0A%0ATotal: ${formatPrice(total)}%0A%0AGostaria de confirmar a disponibilidade dos produtos.`, '_blank')
  }

  return (
    <main>
      {/* ─── Header ─── */}
      <header className="site-header">
        <a href="#inicio" className="brand">
          <span className="brand-mark"><Gem size={17} /></span>
          <span>ANNAS<span className="brand-muted"> PRATAS</span></span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#catalogo" onClick={() => setMenuOpen(false)}>Catálogo</a>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
        </nav>
        <div className="header-actions">
          <button className="cart-button" onClick={() => setCartOpen(true)} aria-label="Abrir carrinho">
            <ShoppingBag size={20} />
            {totalItems > 0 && <span>{totalItems}</span>}
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
            <Menu size={23} />
          </button>
        </div>
      </header>

      {/* ─── Capa ─── */}
      <HeroCover />

      {/* ─── Marquee ─── */}
      <section className="marquee">
        <span>PRATA 925</span>
        <span>DESIGN ATEMPORAL</span>
        <span>FEITO PARA VOCÊ</span>
        <span>PRATA 925</span>
        <span>DESIGN ATEMPORAL</span>
      </section>

      {/* ─── Catálogo ─── */}
      <section id="catalogo" className="catalog-section section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">coleção atual</p>
            <h2>Nosso catálogo<span className="dot">.</span></h2>
          </div>
          <p className="section-intro">
            Peças escolhidas para acompanhar<br />cada versão de você.
          </p>
        </div>

        <div className="category-tabs">
          {categories.map((item) => (
            <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>
              {item === 'Pulseiras' ? 'Peças Femininas' : item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filtered.map((product, index) => {
            const hasMultiplePhotos = getProductImages(product).length > 1
            return (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-number">0{index + 1}</span>

                  {/* Botão "ver fotos" — aparece se houver múltiplas fotos */}
                  {hasMultiplePhotos && (
                    <button
                      className="view-photos-btn"
                      onClick={() => setGallery(product)}
                      aria-label={`Ver fotos de ${product.name}`}
                    >
                      <ImageIcon size={11} />
                      {getProductImages(product).length} fotos
                    </button>
                  )}

                  <button
                    className="quick-add"
                    onClick={() => { changeQuantity(product.id, 1); setCartOpen(true) }}
                    aria-label={`Adicionar ${product.name}`}
                  >
                    <Plus size={19} />
                  </button>
                </div>

                <div className="product-info">
                  <div>
                    <p className="product-category">{product.category}</p>
                    <h3
                      onClick={() => setGallery(product)}
                      style={{ cursor: 'pointer' }}
                      title="Ver fotos"
                    >
                      {product.name}
                    </h3>
                    <p className="product-description">{product.description}</p>
                  </div>
                  <strong>{formatPrice(product.price)}</strong>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* ─── Seção feature ─── */}
      <section className="feature-section section">
        <div className="feature-image">
          <img src="/imagens/WhatsApp%20Image%202026-10-01%20at%2012.05.17.jpeg" alt="Detalhe de joias de prata" />
        </div>
        <div className="feature-copy">
          <p className="eyebrow">o detalhe importa</p>
          <h2>Detalhes que fazem<br /><em>a diferença.</em></h2>
          <p>Cada peça é pensada para iluminar o cotidiano. Materiais honestos, formas que permanecem e um brilho que é só seu.</p>
          <div className="detail-list">
            <span><Gem size={16} /> Prata 925</span>
            <span><Star size={16} /> Qualidade selecionada</span>
            <span><Sparkles size={16} /> Design exclusivo</span>
          </div>
          <a href="#sobre" className="text-link">Conheça nossa essência <ArrowRight size={16} /></a>
        </div>
      </section>

      {/* ─── Editorial ─── */}
      <section className="editorial">
        <div className="editorial-copy">
          <p className="eyebrow">uma pausa para você</p>
          <h2>Seu brilho<br /><em>não pede licença.</em></h2>
          <a href="#catalogo" className="button light">Ver peças <ArrowRight size={17} /></a>
        </div>
        <div className="editorial-image">
          <img src="/imagens/WhatsApp%20Image%202026-10-01%20at%2012.05.17%20(1).jpeg" alt="Colar de prata em composição editorial" />
          <span>02 / 02</span>
        </div>
      </section>

      {/* ─── Sobre ─── */}
      <section id="sobre" className="about section">
        <div>
          <p className="eyebrow">sobre a alma</p>
          <h2>Mais que uma joia,<br /><em>um detalhe que<br />representa você.</em></h2>
        </div>
        <div className="about-copy">
          <p>A Alma Prata nasceu para aproximar joias especiais da vida real. Acreditamos no poder dos pequenos gestos, nas escolhas que contam histórias e em peças que acompanham você, sem definir quem você é.</p>
          <p>Descubra uma curadoria de prata feita para durar — e para fazer sentido.</p>
          <a href="#contato" className="text-link">Fale com a gente <ArrowRight size={16} /></a>
        </div>
      </section>

      {/* ─── Benefícios ─── */}
      <section className="benefits section">
        <div className="benefit"><span>01</span><Gem size={22} /><h3>Prata 925</h3><p>Materiais escolhidos para acompanhar seu ritmo.</p></div>
        <div className="benefit"><span>02</span><Sparkles size={22} /><h3>Peças selecionadas</h3><p>Uma curadoria com intenção em cada detalhe.</p></div>
        <div className="benefit"><span>03</span><Star size={22} /><h3>Atendimento próximo</h3><p>Estamos aqui para ajudar você a escolher.</p></div>
        <div className="benefit"><span>04</span><ShoppingBag size={22} /><h3>Compra fácil</h3><p>Seu pedido resolvido de forma simples pelo WhatsApp.</p></div>
      </section>

      {/* ─── Footer ─── */}
      <footer id="contato">
        <div className="footer-top">
          <div>
            <a href="#inicio" className="brand footer-brand">
              <span className="brand-mark"><Gem size={17} /></span>
              ANNAS<span className="brand-muted"> PRATAS</span>
            </a>
            <p>Prata que combina<br />com você.</p>
          </div>
          <div className="footer-links">
            <div>
              <span>explore</span>
              <a href="#catalogo">Catálogo</a>
              <a href="#sobre">Sobre nós</a>
              <a href="#contato">Contato</a>
            </div>
            <div>
              <span>encontre</span>
              <a href="https://instagram.com" target="_blank">Instagram</a>
              <a href="https://www.instagram.com/annaspratas4/" target="_blank">Instagram: @annaspratas4</a>
              <a href="https://wa.me/556285399059" target="_blank">WhatsApp</a>
              <a href="https://wa.me/5562985399059" target="_blank">WhatsApp: (62) 98539-9059 — Fabíola</a>
              <a href="https://wa.me/5562993838748" target="_blank">WhatsApp: (62) 99383-8748 — Henrique</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2024 Annas Pratas</span>
          <span style={{ color: '#88847c', fontSize: '10px', letterSpacing: '.06em' }}>CNPJ: 57.616.430/0001-50</span>
          <span>feito com intenção <Sparkles size={15} /></span>
        </div>
      </footer>

      {/* ─── Carrinho ─── */}
      {cartOpen && (
        <>
          <div className="overlay" onClick={() => setCartOpen(false)} />
          <aside className="cart-drawer">
            <div className="drawer-header">
              <div>
                <p className="eyebrow">sua seleção</p>
                <h2>Seu carrinho <span>({totalItems})</span></h2>
              </div>
              <button onClick={() => setCartOpen(false)} aria-label="Fechar carrinho"><X size={22} /></button>
            </div>

            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={35} />
                <p>Seu carrinho está esperando<br />por algo especial.</p>
                <button className="button primary" onClick={() => setCartOpen(false)}>Explorar catálogo</button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map((product) => (
                    <div className="cart-item" key={product.id}>
                      <img src={product.image} alt={product.name} />
                      <div className="cart-item-detail">
                        <div>
                          <p>{product.category}</p>
                          <h3>{product.name}</h3>
                        </div>
                        <strong>{formatPrice(product.price * cart[product.id])}</strong>
                        <div className="quantity">
                          <button onClick={() => changeQuantity(product.id, -1)}><Minus size={13} /></button>
                          <span>{cart[product.id]}</span>
                          <button className="quantity-plus" onClick={() => changeQuantity(product.id, 1)}><Plus size={13} /></button>
                          <button className="remove" onClick={() => changeQuantity(product.id, -cart[product.id])}><Trash2 size={14} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div>
                    <span>Total</span>
                    <strong>{formatPrice(total)}</strong>
                  </div>
                  <button className="button whatsapp" onClick={checkout}>Finalizar pelo WhatsApp <ArrowRight size={17} /></button>
                  <small>Você será direcionado para o WhatsApp para confirmar seu pedido.</small>
                </div>
              </>
            )}
          </aside>
        </>
      )}

      {/* ─── Galeria de fotos ─── */}
      {gallery && (
        <ProductGallery product={gallery} onClose={() => setGallery(null)} />
      )}
    </main>
  )
}
