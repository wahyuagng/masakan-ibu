import { styled, keyframes, useTheme } from '@mui/material/styles';
import { Box, Stack, Container, Typography, alpha } from '@mui/material';

const fadeUp = keyframes`
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
`;

const AnimatedBox = styled(Box)<{ delay?: number }>(({ delay = 0 }) => ({
    opacity: 0,
    animation: `${fadeUp} 0.6s ease forwards`,
    animationDelay: `${delay}ms`,
}));

const layananCategories = [
    {
        category: 'Acara Pernikahan',
        icon: '💍',
        items: [
            { name: 'Prasmanan Lengkap', icon: '🍽️', keterangan: 'Populer' },
            { name: 'Nasi Kotak', icon: '📦', keterangan: 'Tersedia' },
            { name: 'Gubukan / Live Cooking', icon: '🔥', keterangan: 'Tersedia' },
            { name: 'Dekorasi Meja Prasmanan', icon: '🌸', keterangan: 'Tersedia' },
        ],
    },
    {
        category: 'Acara Korporat',
        icon: '🏢',
        items: [
            { name: 'Lunch Box Rapat', icon: '🥡', keterangan: 'Populer' },
            { name: 'Coffee Break', icon: '☕', keterangan: 'Tersedia' },
            { name: 'Gathering & Outing', icon: '🎉', keterangan: 'Tersedia' },
            { name: 'Seminar & Workshop', icon: '📋', keterangan: 'Tersedia' },
        ],
    },
    {
        category: 'Acara Keluarga',
        icon: '👨‍👩‍👧',
        items: [
            { name: 'Ulang Tahun', icon: '🎂', keterangan: 'Populer' },
            { name: 'Syukuran / Arisan', icon: '🤲', keterangan: 'Tersedia' },
            { name: 'Aqiqah / Khitanan', icon: '🌙', keterangan: 'Tersedia' },
            { name: 'Reuni Keluarga', icon: '🏠', keterangan: 'Tersedia' },
        ],
    },
];

const keteranganColor: Record<string, string> = {
    Populer: '#D32F2F',
    Tersedia: '#2E7D32',
};

const TechStack = () => {
    const theme = useTheme();
    const accent = theme.palette.primary.main;

    return (
        <Box
            component="section"
            id="layanan"
            sx={{
                py: { xs: 8, md: 12 },
                bgcolor: 'background.paper',
            }}
        >
            <Container maxWidth="lg">
                <AnimatedBox delay={0} sx={{ textAlign: 'center', mb: 7 }}>
                    <Typography
                        variant="overline"
                        sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: 3, fontSize: 12 }}
                    >
                        Layanan Kami
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: 800,
                            fontSize: { xs: '1.9rem', md: '2.6rem' },
                            letterSpacing: '-0.02em',
                            color: 'text.primary',
                            mt: 1,
                        }}
                    >
                        Siap melayani{' '}
                        <Box component="span" sx={{ color: accent }}>
                            berbagai acara
                        </Box>
                    </Typography>
                </AnimatedBox>

                <Stack spacing={3}>
                    {layananCategories.map((cat, catIndex) => (
                        <AnimatedBox key={cat.category} delay={catIndex * 100}>
                            <Box
                                sx={{
                                    p: { xs: 3, md: 4 },
                                    borderRadius: 3,
                                    border: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
                                    bgcolor: 'background.default',
                                }}
                            >
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={700}
                                    color="text.primary"
                                    mb={2.5}
                                    sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                                >
                                    <span>{cat.icon}</span> {cat.category}
                                </Typography>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        gap: 1.5,
                                    }}
                                >
                                    {cat.items.map((item) => (
                                        <Box
                                            key={item.name}
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 1,
                                                px: 2,
                                                py: 1,
                                                borderRadius: 2,
                                                border: `1px solid ${alpha(theme.palette.divider, 0.8)}`,
                                                bgcolor: 'background.paper',
                                                cursor: 'default',
                                                transition: 'border-color 0.2s',
                                                '&:hover': { borderColor: alpha(accent, 0.4) },
                                            }}
                                        >
                                            <span style={{ fontSize: 16 }}>{item.icon}</span>
                                            <Typography variant="body2" fontWeight={500} color="text.primary" fontSize={13}>
                                                {item.name}
                                            </Typography>
                                            <Box
                                                sx={{
                                                    width: 7,
                                                    height: 7,
                                                    borderRadius: '50%',
                                                    bgcolor: keteranganColor[item.keterangan] ?? accent,
                                                    ml: 0.5,
                                                }}
                                            />
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </AnimatedBox>
                    ))}
                </Stack>
            </Container>
        </Box>
    );
};

export default TechStack;
