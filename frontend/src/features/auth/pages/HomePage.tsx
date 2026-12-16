import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Chip,
  Avatar,
  Stack,
  Paper,
  useTheme,
  Link as MuiLink,
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Verified as VerifiedIcon,
  Message as MessageIcon,
  Bolt as BoltIcon,
  Shield as ShieldIcon,
  Star as StarIcon,
  ArrowForward as ArrowIcon,
  LocationOn as LocationIcon,
  TwoWheeler as MotoIcon,
  Build as PartIcon,
  Checkroom as AccessoryIcon,
  Terrain as TerrainIcon,
  ElectricScooter as ScooterIcon,
  DirectionsBike as CrossIcon,
  Whatshot as FlameIcon,
} from '@mui/icons-material';

const HERO_IMG = 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2000&auto=format&fit=crop';

const PUBLISH_PATH = '/dashboard/listings/new';

const UNIVERSES = [
  { label: 'Motos', desc: 'Roadsters, trails, sportives, scooters…', link: '/search?type=MOTORCYCLE', icon: <MotoIcon />, count: '8 400+ annonces' },
  { label: 'Pièces détachées', desc: 'Moteurs, freins, pneus, échappements…', link: '/search?type=PART', icon: <PartIcon />, count: '2 600+ annonces' },
  { label: 'Accessoires', desc: 'Casques, blousons, gants, bagagerie…', link: '/search?type=ACCESSORY', icon: <AccessoryIcon />, count: '1 400+ annonces' },
];

const MOTO_CATEGORIES = [
  { label: 'Roadster', count: '1 240', icon: <MotoIcon /> },
  { label: 'Trail', count: '860', icon: <TerrainIcon /> },
  { label: 'Sportive', count: '640', icon: <BoltIcon /> },
  { label: 'Scooter', count: '1 520', icon: <ScooterIcon /> },
  { label: 'Cross', count: '430', icon: <CrossIcon /> },
  { label: 'Custom', count: '310', icon: <FlameIcon /> },
];

const FEATURED = [
  {
    id: '1',
    img: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop',
    brand: 'Yamaha MT-07',
    price: '18 500 000 Ar',
    meta: '2022 • 12 400 km • 689 cc',
    city: 'Antananarivo',
    tag: 'Sponsorisé',
  },
  {
    id: '2',
    img: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop',
    brand: 'Honda CB500F',
    price: '15 900 000 Ar',
    meta: '2021 • 18 200 km • 471 cc',
    city: 'Toamasina',
    tag: 'Vérifié',
  },
  {
    id: '3',
    img: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=800&auto=format&fit=crop',
    brand: 'KTM Duke 390',
    price: '13 200 000 Ar',
    meta: '2023 • 6 800 km • 398 cc',
    city: 'Antsirabe',
    tag: 'Nouveau',
  },
  {
    id: '4',
    img: 'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?q=80&w=800&auto=format&fit=crop',
    brand: 'Kawasaki Z900',
    price: '32 000 000 Ar',
    meta: '2022 • 9 500 km • 948 cc',
    city: 'Mahajanga',
    tag: 'Pro',
  },
];

export default function HomePage() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const isDark = theme.palette.mode === 'dark';

  const submitSearch = () => {
    navigate(q ? `/search?search=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <Box>
      {/* ============ HERO ============ */}
      <Box sx={{ position: 'relative', overflow: 'hidden', background: '#0C1526', color: '#fff' }}>
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${HERO_IMG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(110deg, rgba(12,21,38,0.98) 0%, rgba(20,16,50,0.88) 45%, rgba(29,78,216,0.35) 80%, rgba(12,21,38,0.5) 100%)',
          }}
        />
        <Box className="hero-grain" sx={{ position: 'absolute', inset: 0 }} />

        <Container maxWidth="xl" sx={{ position: 'relative', py: { xs: 6, md: 10 } }}>
          <Grid container spacing={5} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack direction="row" spacing={1} sx={{ mb: 2.5, flexWrap: 'wrap' }}>
                <Chip
                  icon={<BoltIcon sx={{ fontSize: 14 }} />}
                  label="N°1 moto à Madagascar"
                  sx={{
                    bgcolor: 'rgba(59,130,246,0.15)',
                    color: '#BFDBFE',
                    border: '1px solid rgba(96,165,250,0.3)',
                    fontWeight: 700,
                    height: 28,
                  }}
                />
                <Chip
                  icon={<VerifiedIcon sx={{ fontSize: 14 }} />}
                  label="+12 000 annonces vérifiées"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.06)',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.12)',
                    fontWeight: 700,
                    height: 28,
                  }}
                />
              </Stack>

              <Typography variant="h1" className="text-balance" sx={{ fontSize: { xs: '2.2rem', md: '3.5rem' }, mb: 1 }}>
                Motos, pièces &<br />
                <Box component="span" sx={{ background: 'linear-gradient(90deg,#60A5FA,#FBBF24)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
                  accessoires.
                </Box>
              </Typography>

              <Typography variant="h6" sx={{ mt: 2, color: 'rgba(255,255,255,0.7)', fontWeight: 500, maxWidth: 540, lineHeight: 1.65 }}>
                Achetez et vendez en toute confiance : annonces vérifiées, vendeurs notés et messagerie sécurisée, partout à Madagascar.
              </Typography>

              {/* Barre de recherche */}
              <Paper
                sx={{
                  mt: 3.5,
                  p: 1,
                  borderRadius: 8,
                  display: 'flex',
                  gap: 1,
                  flexDirection: { xs: 'column', sm: 'row' },
                  bgcolor: isDark ? 'rgba(21,34,56,0.95)' : '#fff',
                  boxShadow: '0 20px 50px -12px rgba(0,0,0,0.4)',
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : 'none',
                }}
              >
                <TextField
                  fullWidth
                  placeholder="Marque, modèle, pièce… (ex : Yamaha MT-07)"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && submitSearch()}
                  slotProps={{
                    input: {
                      startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />,
                    },
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'transparent', borderRadius: 6 } }}
                />
                <TextField
                  select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  slotProps={{ select: { displayEmpty: true } }}
                  sx={{ minWidth: { sm: 180 }, '& .MuiOutlinedInput-root': { borderRadius: 6 } }}
                >
                  <MenuItem value="">Toute l'île</MenuItem>
                  {['Antananarivo', 'Toamasina', 'Antsirabe', 'Mahajanga', 'Fianarantsoa', 'Toliara'].map((c) => (
                    <MenuItem key={c} value={c}>{c}</MenuItem>
                  ))}
                </TextField>
                <Button variant="contained" color="secondary" size="large" onClick={submitSearch} sx={{ whiteSpace: 'nowrap', px: 3.5, borderRadius: 6 }}>
                  Rechercher
                </Button>
              </Paper>

              {/* Stats */}
              <Stack direction="row" spacing={4} sx={{ mt: 3.5 }}>
                {[
                  ['12 400+', 'Annonces actives'],
                  ['8 200+', 'Vendeurs vérifiés'],
                  ['98%', 'Acheteurs satisfaits'],
                ].map(([v, l]) => (
                  <Box key={l}>
                    <Typography variant="h5" sx={{ fontWeight: 800, fontSize: { xs: '1.5rem', md: '2rem' } }}>{v}</Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.55)', fontWeight: 600, letterSpacing: '0.04em' }}>{l}</Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>

            {/* Carte flottante */}
            <Grid size={{ xs: 12, md: 5 }} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Card sx={{ bgcolor: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', p: 1, borderRadius: 10 }}>
                <CardContent>
                  <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: 'center' }}>
                    <Avatar sx={{ bgcolor: '#1D4ED8', width: 40, height: 40 }}><BoltIcon fontSize="medium" /></Avatar>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Vente flash du jour</Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>Honda CB500F · Toamasina</Typography>
                    </Box>
                    <Box sx={{ flexGrow: 1 }} />
                    <Chip label="-12%" size="small" sx={{ bgcolor: '#1D4ED8', color: '#fff', fontWeight: 800, borderRadius: 4 }} />
                  </Stack>
                  <Box sx={{ borderRadius: 6, overflow: 'hidden', mb: 2 }}>
                    <img src={FEATURED[1].img} alt="moto" style={{ height: 200, width: '100%', objectFit: 'cover' }} />
                  </Box>
                  <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 800 }}>15 900 000 Ar</Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>2021 · 18 200 km · Vérifié</Typography>
                    </Box>
                    <Button variant="contained" color="secondary" component={Link} to="/search" endIcon={<ArrowIcon />} size="small" sx={{ borderRadius: 6 }}>
                      Voir
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ============ UNIVERS ============ */}
      <Container maxWidth="xl" sx={{ mt: { xs: 3, md: -4 }, position: 'relative', zIndex: 2 }}>
        <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 8, elevation: 1 }}>
          <Stack direction="row" sx={{ mb: 2.5, alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>Trois univers, une seule adresse</Typography>
            <MuiLink component={Link} to="/search" underline="hover" sx={{ fontWeight: 700, color: 'secondary.main', fontSize: '0.875rem' }}>
              Tout voir <ArrowIcon fontSize="small" sx={{ ml: 0.5 }} />
            </MuiLink>
          </Stack>
          <Grid container spacing={2}>
            {UNIVERSES.map((u) => (
              <Grid key={u.label} size={{ xs: 12, md: 4 }}>
                <Card
                  component={Link}
                  to={u.link}
                  sx={{
                    p: 2.5,
                    display: 'flex',
                    gap: 2,
                    alignItems: 'flex-start',
                    cursor: 'pointer',
                    borderRadius: 8,
                    transition: 'all 180ms ease',
                    border: '1px solid rgba(23,24,43,0.06)',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      borderColor: 'rgba(29,78,216,0.3)',
                      boxShadow: '0 12px 32px -8px rgba(29,78,216,0.25)',
                    },
                  }}
                >
                  <Avatar sx={{ width: 56, height: 56, flexShrink: 0, background: 'linear-gradient(135deg,#DBEAFE,#BFDBFE)', color: '#1E3A8A' }}>
                    {u.icon}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>{u.label}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>{u.desc}</Typography>
                    <Typography variant="caption" color="secondary.main" sx={{ fontWeight: 800, letterSpacing: '0.02em' }}>{u.count}</Typography>
                  </Box>
                  <ArrowIcon color="secondary" />
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ mt: 3.5, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" sx={{ mb: 2, alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Explorer les motos par style</Typography>
              <MuiLink component={Link} to="/search?type=MOTORCYCLE" underline="hover" sx={{ fontWeight: 700, color: 'secondary.main', fontSize: '0.8125rem' }}>
                Toutes les motos <ArrowIcon fontSize="small" sx={{ ml: 0.5 }} />
              </MuiLink>
            </Stack>
            <Box
              className="stagger"
              sx={{
                display: 'flex',
                gap: 1,
                overflowX: 'auto',
                pb: 0.5,
                mx: -0.5,
                px: 0.5,
                scrollSnapType: 'x mandatory',
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': { display: 'none' },
              }}
            >
              {MOTO_CATEGORIES.map((c) => (
                <Card
                  key={c.label}
                  component={Link}
                  to="/search?type=MOTORCYCLE"
                  sx={{
                    minWidth: 160,
                    flexShrink: 0,
                    scrollSnapAlign: 'start',
                    p: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    cursor: 'pointer',
                    borderRadius: 8,
                    transition: 'all 180ms ease',
                    border: '1px solid rgba(23,24,43,0.06)',
                    '&:hover': {
                      borderColor: 'rgba(29,78,216,0.3)',
                      boxShadow: '0 8px 24px -8px rgba(29,78,216,0.3)',
                      '& .style-arrow': { opacity: 1, transform: 'translateX(0)' },
                      '& .style-icon': { bgcolor: 'secondary.main', color: '#fff' },
                    },
                  }}
                >
                  <Avatar className="style-icon" sx={{ width: 40, height: 40, flexShrink: 0, bgcolor: 'rgba(29,78,216,0.1)', color: 'secondary.main', transition: 'all 180ms ease' }}>
                    {c.icon}
                  </Avatar>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, whiteSpace: 'nowrap' }}>{c.label}</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>{c.count} annonces</Typography>
                  </Box>
                  <ArrowIcon className="style-arrow" fontSize="small" color="secondary" sx={{ opacity: 0, transform: 'translateX(-4px)', transition: 'all 180ms ease' }} />
                </Card>
              ))}
            </Box>
          </Box>
        </Paper>
      </Container>

      {/* ============ ANNONCES À LA UNE ============ */}
      <Container maxWidth="xl" sx={{ mt: 6 }}>
        <Stack direction="row" sx={{ mb: 2.5, alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <Box>
            <Chip label="Sélection du jour" color="secondary" size="small" sx={{ mb: 1, fontWeight: 800, height: 24, borderRadius: 4 }} />
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>Annonces à la une</Typography>
            <Typography variant="body1" color="text.secondary">Les meilleures opportunités, vérifiées par nos équipes.</Typography>
          </Box>
          <Button component={Link} to="/search" variant="outlined" endIcon={<ArrowIcon />} sx={{ display: { xs: 'none', sm: 'inline-flex' }, borderRadius: 6 }}>
            Voir les 12 400 annonces
          </Button>
        </Stack>

        <Grid container spacing={3}>
          {FEATURED.map((m) => (
            <Grid key={m.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card
                component={Link}
                to="/search"
                sx={{ overflow: 'hidden', height: '100%', borderRadius: 8, transition: 'all 180ms ease', '&:hover': { transform: 'translateY(-6px)', boxShadow: 3 } }}
              >
                <Box sx={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                  <img src={m.img} alt={m.brand} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 400ms ease' }} />
                  <Chip label={m.tag} size="small" color="secondary" sx={{ position: 'absolute', top: 10, left: 10, fontWeight: 800, borderRadius: 4, height: 22 }} />
                </Box>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.3 }}>{m.brand}</Typography>
                  <Typography variant="h6" color="secondary.main" sx={{ fontWeight: 800, mt: 0.5 }}>{m.price}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{m.meta}</Typography>
                  <Stack direction="row" spacing={0.5} sx={{ mt: 1.5, alignItems: 'center' }}>
                    <LocationIcon fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{m.city}</Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ============ POURQUOI ============ */}
      <Box sx={{ mt: 8, py: 7, bgcolor: isDark ? 'rgba(59,130,246,0.04)' : '#fff', borderY: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="xl">
          <Typography variant="h4" sx={{ fontWeight: 800, textAlign: 'center', mb: 0.5 }}>Pourquoi MotoMarket ?</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5, mb: 4.5, textAlign: 'center', maxWidth: 600, mx: 'auto' }}>
            Une expérience d'achat pensée pour les motards, de la recherche à la remise des clés.
          </Typography>
          <Grid container spacing={3}>
            {[
              { icon: <ShieldIcon />, title: 'Annonces vérifiées', desc: 'Identité du vendeur contrôlée, photos réelles et historique transparent avant publication.' },
              { icon: <MessageIcon />, title: 'Messagerie sécurisée', desc: 'Échangez directement avec les vendeurs sans exposer votre numéro. Fini le spam.' },
              { icon: <StarIcon />, title: 'Avis & notes vendeurs', desc: 'Chaque vendeur est noté par la communauté. Achetez les yeux fermés.' },
            ].map((f) => (
              <Grid key={f.title} size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 2, height: '100%', borderRadius: 8, border: '1px solid rgba(23,24,43,0.06)', transition: 'all 180ms ease', '&:hover': { borderColor: 'rgba(29,78,216,0.25)', boxShadow: '0 8px 24px -8px rgba(29,78,216,0.15)' } }}>
                  <Avatar sx={{ mb: 1.5, width: 48, height: 48, background: 'linear-gradient(135deg,#1D4ED8,#1E40AF)', color: '#fff' }}>
                    {f.icon}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }} gutterBottom>{f.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>{f.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ============ CTA VENDEUR ============ */}
      <Container maxWidth="xl" sx={{ mt: 7, mb: 4 }}>
        <Box
          sx={{
            borderRadius: 10,
            overflow: 'hidden',
            position: 'relative',
            background: 'linear-gradient(125deg, #0F172A 0%, #172554 55%, #1E3A8A 100%)',
            color: '#fff',
            p: { xs: 3.5, md: 6 },
          }}
        >
          <Box sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(500px 240px at 85% 20%, rgba(96,165,250,0.35), transparent)', pointerEvents: 'none' }} />
          <Grid container spacing={4} sx={{ position: 'relative', alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Chip label="Offre vendeurs Pro" size="small" sx={{ mb: 1.5, bgcolor: 'rgba(255,255,255,0.1)', color: '#BFDBFE', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 4, height: 24 }} />
              <Typography variant="h3" sx={{ fontWeight: 800, fontSize: { xs: '1.7rem', md: '2.4rem' }, lineHeight: 1.15 }}>
                Vendez moto, pièce ou accessoire en moins de 7 jours.
              </Typography>
              <Typography variant="body1" sx={{ mt: 1.5, color: 'rgba(255,255,255,0.75)', maxWidth: 500, lineHeight: 1.7 }}>
                Photos illimitées, badge vérifié, mise en avant et statistiques de vues.
                Publier prend 2 minutes — c'est gratuit.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
                <Button variant="contained" color="secondary" size="large" startIcon={<AddIcon />} component={Link} to={PUBLISH_PATH} sx={{ borderRadius: 6 }}>
                  Publier mon annonce
                </Button>
                <Button variant="outlined" size="large" component={Link} to="/search" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)', borderRadius: 6, '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' } }}>
                  Voir comment ça marche
                </Button>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Paper sx={{ p: 2.5, borderRadius: 8, bgcolor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', color: '#fff' }}>
                {[
                  ['2 min', 'pour publier votre annonce'],
                  ['3×', 'plus de contacts avec le badge vérifié'],
                  ['0 Ar', 'pour votre première annonce'],
                ].map(([v, l]) => (
                  <Box key={l} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.5, borderBottom: '1px solid rgba(255,255,255,0.08)', '&:last-child': { border: 0 } }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#BFDBFE', minWidth: 70, fontSize: '1.5rem' }}>{v}</Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>{l}</Typography>
                  </Box>
                ))}
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}