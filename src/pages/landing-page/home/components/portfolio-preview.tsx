import { styled, useTheme, keyframes } from '@mui/material/styles';
import { Box, Chip, Stack, alpha, Button, Container, Typography } from '@mui/material';

const fadeUp = keyframes`
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
`;

const AnimatedBox = styled(Box)<{ delay?: number }>(({ delay = 0 }) => ({
    opacity: 0,
    animation: `${fadeUp} 0.6s ease forwards`,
    animationDelay: `${delay}ms`,
}));

type MenuItem = {
    id: number;
    nama: string;
    kategori: string;
    deskripsi: string;
    harga: string;
    tags: string[];
    emoji: string;
};

const MENU_ITEMS: MenuItem[] = [
    {
        id: 1,
        nama: 'Nasi Liwet Komplit',
        kategori: 'Nasi',
        deskripsi: 'Nasi liwet khas Solo dengan lauk ayam suwir, telur pindang, sayur labu, dan sambal goreng. Disajikan di atas daun pisang.',
        harga: 'Rp 35.000 / porsi',
        tags: ['Bestseller', 'Halal', 'Vegetarian tersedia'],
        emoji: '🍚',
    },
    {
        id: 2,
        nama: 'Rendang Daging Sapi',
        kategori: 'Lauk Pauk',
        deskripsi: 'Rendang otentik Minang dengan daging sapi pilihan, dimasak perlahan dalam santan dan rempah pilihan hingga empuk dan kaya rasa.',
        harga: 'Rp 45.000 / porsi',
        tags: ['Bestseller', 'Halal'],
        emoji: '🥩',
    },
    {
        id: 3,
        nama: 'Sop Buntut Kuah Bening',
        kategori: 'Sup',
        deskripsi: 'Sop buntut sapi dengan kuah bening yang gurih, dilengkapi wortel, kentang, dan tomat. Cocok untuk acara formal maupun keluarga.',
        harga: 'Rp 55.000 / porsi',
        tags: ['Premium', 'Halal'],
        emoji: '🍲',
    },
    {
        id: 4,
        nama: 'Ayam Bakar Taliwang',
        kategori: 'Ayam',
        deskripsi: 'Ayam kampung muda yang dibakar dengan bumbu khas Lombok — pedas, gurih, dan harum. Disajikan dengan plecing kangkung dan nasi putih.',
        harga: 'Rp 40.000 / porsi',
        tags: ['Pedas', 'Halal', 'Populer'],
        emoji: '🍗',
    },
    {
        id: 5,
        nama: 'Gado-Gado Jakarta',
        kategori: 'Sayuran',
        deskripsi: 'Sayuran rebus segar dengan bumbu kacang khas Jakarta yang creamy dan sedikit manis. Lengkap dengan lontong, telur, dan kerupuk.',
        harga: 'Rp 25.000 / porsi',
        tags: ['Vegetarian', 'Halal', 'Segar'],
        emoji: '🥗',
    },
    {
        id: 6,
        nama: 'Tumpeng Mini',
        kategori: 'Paket Spesial',
        deskripsi: 'Tumpeng nasi kuning lengkap dengan lauk-pauk tradisional: ayam ingkung, urap, tempe orek, dan sambal goreng ati. Cocok untuk syukuran.',
        harga: 'Rp 350.000 / tumpeng',
        tags: ['Paket', 'Halal', 'Spesial'],
        emoji: '🎋',
    },
];

const CATEGORIES = ['Semua', 'Nasi', 'Lauk Pauk', 'Sup', 'Ayam', 'Sayuran', 'Paket Spesial'];

const TagBadge = ({ label }: { label: string }) => {
    const theme = useTheme();
    return (
        <Box
            component="span"
            sx={{
                display: 'inline-block',
                px: 1.2,
                py: 0.3,
                borderRadius: 1,
                fontSize: 11,
                fontWeight: 600,
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            }}
        >
            {label}
        </Box>
    );
};

const PortfolioPreview = () => {
    const theme = useTheme();
    const accent = theme.palette.primary.main;

    return (
        <Box
            component="section"
            id="katalog"
            sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}
        >
            <Container maxWidth="lg">
                <AnimatedBox delay={0}>
                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                        <Typography
                            variant="overline"
                            sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: 3, fontSize: 12 }}
                        >
                            Katalog Menu
                        </Typography>
                        <Typography
                            variant="h2"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: '1.9rem', md: '2.6rem' },
                                letterSpacing: '-0.02em',
                                color: 'text.primary',
                                mt: 1,
                                mb: 1,
                            }}
                        >
                            Menu{' '}
                            <Box component="span" sx={{ color: accent }}>
                                andalan
                            </Box>{' '}
                            kami
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 4, maxWidth: 480, mx: 'auto' }}>
                            Semua menu dapat disesuaikan dengan jumlah tamu dan anggaran Anda. Hubungi kami untuk paket custom.
                        </Typography>
                    </Box>

                    {/* Category filter */}
                    <Stack direction="row" flexWrap="wrap" gap={1} justifyContent="center" mb={5}>
                        {CATEGORIES.map((cat) => (
                            <Chip
                                key={cat}
                                label={cat}
                                size="small"
                                sx={{
                                    fontWeight: 600,
                                    fontSize: 12,
                                    cursor: 'default',
                                    bgcolor: cat === 'Semua' ? alpha(accent, 0.1) : 'transparent',
                                    color: cat === 'Semua' ? accent : 'text.secondary',
                                    border: `1px solid ${cat === 'Semua' ? alpha(accent, 0.3) : alpha(theme.palette.divider, 0.8)}`,
                                }}
                            />
                        ))}
                    </Stack>

                    {/* Menu grid */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
                            gap: 3,
                        }}
                    >
                        {MENU_ITEMS.map((item, index) => (
                            <AnimatedBox key={item.id} delay={index * 70}>
                                <Box
                                    sx={{
                                        height: '100%',
                                        borderRadius: 3,
                                        border: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
                                        bgcolor: 'background.paper',
                                        overflow: 'hidden',
                                        transition: 'border-color 0.2s, box-shadow 0.2s',
                                        '&:hover': {
                                            borderColor: alpha(accent, 0.4),
                                            boxShadow: `0 4px 20px ${alpha(accent, 0.08)}`,
                                        },
                                    }}
                                >
                                    {/* Emoji header */}
                                    <Box
                                        sx={{
                                            height: 100,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: 52,
                                            bgcolor: alpha(accent, 0.05),
                                            borderBottom: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
                                        }}
                                    >
                                        {item.emoji}
                                    </Box>

                                    <Box sx={{ p: 2.5 }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={0.5}>
                                            <Typography variant="subtitle2" fontWeight={700} color="text.primary" fontSize={14}>
                                                {item.nama}
                                            </Typography>
                                            <Chip
                                                label={item.kategori}
                                                size="small"
                                                sx={{
                                                    fontSize: 10,
                                                    height: 20,
                                                    fontWeight: 600,
                                                    bgcolor: alpha(theme.palette.secondary.main, 0.1),
                                                    color: theme.palette.secondary.main,
                                                    flexShrink: 0,
                                                    ml: 1,
                                                }}
                                            />
                                        </Stack>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ lineHeight: 1.6, mb: 1.5, fontSize: 12 }}
                                        >
                                            {item.deskripsi}
                                        </Typography>

                                        <Typography
                                            variant="subtitle2"
                                            color="primary.main"
                                            fontWeight={700}
                                            fontSize={13}
                                            mb={1.5}
                                        >
                                            {item.harga}
                                        </Typography>

                                        <Stack direction="row" flexWrap="wrap" gap={0.6}>
                                            {item.tags.map((t) => (
                                                <TagBadge key={t} label={t} />
                                            ))}
                                        </Stack>
                                    </Box>
                                </Box>
                            </AnimatedBox>
                        ))}
                    </Box>

                    {/* CTA */}
                    <Box sx={{ textAlign: 'center', mt: 6 }}>
                        <Typography variant="body2" color="text.secondary" mb={2}>
                            Tertarik dengan menu kami? Konsultasikan kebutuhan acara Anda sekarang.
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            href="https://wa.me/6281310826931"
                            target="_blank"
                            rel="noopener"
                            sx={{ fontWeight: 700, textTransform: 'none', borderRadius: 2, px: 5 }}
                        >
                            Konsultasi via WhatsApp
                        </Button>
                    </Box>
                </AnimatedBox>
            </Container>
        </Box>
    );
};

export default PortfolioPreview;
