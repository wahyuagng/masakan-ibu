import { styled, useTheme, keyframes } from '@mui/material/styles';
import { Box, Chip, Stack, alpha, Button, Container, Typography } from '@mui/material';

const fadeUp = keyframes`
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
`;

const floatY = keyframes`
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-8px); }
`;

const AnimatedBox = styled(Box)<{ delay?: number }>(({ delay = 0 }) => ({
    opacity: 0,
    animation: `${fadeUp} 0.65s ease forwards`,
    animationDelay: `${delay}ms`,
}));

const FloatingCard = styled(Box)(({ theme }) => ({
    animation: `${floatY} 4s ease-in-out infinite`,
    background: theme.palette.background.paper,
    backdropFilter: 'blur(12px)',
    borderRadius: 14,
    border: `1px solid ${alpha(theme.palette.divider, 0.8)}`,
    padding: '14px 18px',
    boxShadow: theme.shadows[4],
}));

const StatCard = ({ value, label, delay, floatDelay = '0s' }: { value: string; label: string; delay: number; floatDelay?: string }) => {
    const theme = useTheme();
    return (
        <AnimatedBox delay={delay}>
            <FloatingCard sx={{ animationDelay: floatDelay, minWidth: 110, textAlign: 'center' }}>
                <Typography variant="h6" fontWeight={800} color="primary.main" fontSize={18}>
                    {value}
                </Typography>
                <Typography variant="caption" color="text.secondary" fontSize={11}>
                    {label}
                </Typography>
            </FloatingCard>
        </AnimatedBox>
    );
};

const Hero = () => {
    const theme = useTheme();
    const accent = theme.palette.primary.main;
    const secondary = theme.palette.secondary.main;
    const isDark = theme.palette.mode === 'dark';

    return (
        <Box
            component="section"
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                bgcolor: 'background.default',
                pt: { xs: 10, md: 0 },
                pb: { xs: 8, md: 0 },
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background decoration */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '-20%',
                    right: '-10%',
                    width: { xs: 300, md: 500 },
                    height: { xs: 300, md: 500 },
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${alpha(accent, isDark ? 0.15 : 0.08)} 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    bottom: '-10%',
                    left: '-5%',
                    width: { xs: 200, md: 350 },
                    height: { xs: 200, md: 350 },
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${alpha(secondary, isDark ? 0.12 : 0.06)} 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }}
            />

            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                        gap: { xs: 6, md: 8 },
                        alignItems: 'center',
                    }}
                >
                    {/* Left — text */}
                    <Box>
                        <AnimatedBox delay={0}>
                            <Chip
                                label="🍴 Catering Terpercaya Sejak 2010"
                                size="small"
                                sx={{
                                    mb: 3,
                                    fontWeight: 600,
                                    fontSize: 12,
                                    bgcolor: alpha(accent, 0.1),
                                    color: accent,
                                    border: `1px solid ${alpha(accent, 0.2)}`,
                                }}
                            />
                        </AnimatedBox>

                        <AnimatedBox delay={100}>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontWeight: 900,
                                    fontSize: { xs: '2.4rem', md: '3.4rem' },
                                    lineHeight: 1.1,
                                    letterSpacing: '-0.03em',
                                    color: 'text.primary',
                                    mb: 2,
                                }}
                            >
                                Masakan Rumahan{' '}
                                <Box component="span" sx={{ color: accent }}>
                                    Lezat
                                </Box>{' '}
                                untuk Setiap{' '}
                                <Box component="span" sx={{ color: secondary }}>
                                    Acara
                                </Box>
                            </Typography>
                        </AnimatedBox>

                        <AnimatedBox delay={200}>
                            <Typography
                                variant="body1"
                                sx={{
                                    color: 'text.secondary',
                                    fontSize: { xs: 15, md: 16 },
                                    lineHeight: 1.75,
                                    mb: 4,
                                    maxWidth: 480,
                                }}
                            >
                                Kami menyajikan cita rasa masakan ibu yang autentik — dari pernikahan, ulang tahun, arisan, hingga acara korporat. Higienis, tepat waktu, dan selalu memuaskan.
                            </Typography>
                        </AnimatedBox>

                        <AnimatedBox delay={300}>
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                                <Button
                                    variant="contained"
                                    size="large"
                                    href="https://wa.me/6281310826931"
                                    target="_blank"
                                    rel="noopener"
                                    sx={{
                                        fontWeight: 700,
                                        textTransform: 'none',
                                        borderRadius: 2,
                                        px: 4,
                                        fontSize: 15,
                                    }}
                                >
                                    Pesan via WhatsApp
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    onClick={() => {
                                        const el = document.querySelector('#katalog');
                                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    sx={{
                                        fontWeight: 700,
                                        textTransform: 'none',
                                        borderRadius: 2,
                                        px: 4,
                                        fontSize: 15,
                                        borderColor: alpha(accent, 0.4),
                                        '&:hover': { borderColor: accent },
                                    }}
                                >
                                    Lihat Katalog Menu
                                </Button>
                            </Stack>
                        </AnimatedBox>
                    </Box>

                    {/* Right — visual */}
                    <Box
                        sx={{
                            position: 'relative',
                            display: { xs: 'none', md: 'flex' },
                            justifyContent: 'center',
                            alignItems: 'center',
                            minHeight: 420,
                        }}
                    >
                        {/* Center food image placeholder */}
                        <Box
                            sx={{
                                width: 300,
                                height: 300,
                                borderRadius: '50%',
                                background: `radial-gradient(135deg, ${alpha(accent, 0.15)} 0%, ${alpha(secondary, 0.1)} 100%)`,
                                border: `2px solid ${alpha(accent, 0.2)}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 100,
                            }}
                        >
                            🍛
                        </Box>

                        {/* Stat cards */}
                        <Box sx={{ position: 'absolute', top: '6%', left: '0%' }}>
                            <StatCard value="500+" label="Acara Sukses" delay={380} floatDelay="0.4s" />
                        </Box>
                        <Box sx={{ position: 'absolute', top: '12%', right: '0%' }}>
                            <StatCard value="15 Tahun" label="Pengalaman" delay={500} floatDelay="0.8s" />
                        </Box>
                        <Box sx={{ position: 'absolute', bottom: '10%', left: '2%' }}>
                            <StatCard value="1000+" label="Pelanggan Puas" delay={620} floatDelay="1.2s" />
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Hero;
