import { styled, useTheme, keyframes } from '@mui/material/styles';
import { Box, Stack, alpha, Container, Typography } from '@mui/material';

const fadeUp = keyframes`
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
`;

const AnimatedBox = styled(Box)<{ delay?: number }>(({ delay = 0 }) => ({
    opacity: 0,
    animation: `${fadeUp} 0.6s ease forwards`,
    animationDelay: `${delay}ms`,
}));

const facts = [
    { label: 'Berdiri sejak', value: '2010' },
    { label: 'Wilayah layanan', value: 'Jabodetabek' },
    { label: 'Kapasitas per acara', value: 'Hingga 2.000 porsi' },
    { label: 'Sertifikasi', value: 'Halal MUI' },
];

const About = () => {
    const theme = useTheme();
    const accent = theme.palette.primary.main;

    return (
        <Box
            component="section"
            id="about"
            sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                        gap: { xs: 6, md: 10 },
                        alignItems: 'center',
                    }}
                >
                    {/* Left */}
                    <AnimatedBox delay={0}>
                        <Typography
                            variant="overline"
                            sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: 3, fontSize: 12 }}
                        >
                            Tentang Kami
                        </Typography>
                        <Typography
                            variant="h2"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: '2rem', md: '2.6rem' },
                                letterSpacing: '-0.02em',
                                color: 'text.primary',
                                mt: 1,
                                mb: 3,
                            }}
                        >
                            Cita rasa{' '}
                            <Box component="span" sx={{ color: accent }}>
                                rumahan
                            </Box>{' '}
                            yang tak terlupakan
                        </Typography>
                        <Stack spacing={2}>
                            <Typography variant="body1" color="text.secondary" lineHeight={1.75}>
                                Masakan Ibu lahir dari kecintaan terhadap masakan tradisional Indonesia yang kaya rempah. Kami percaya bahwa makanan bukan sekadar pengisi perut — melainkan bagian dari kenangan indah setiap acara Anda.
                            </Typography>
                            <Typography variant="body1" color="text.secondary" lineHeight={1.75}>
                                Dengan pengalaman lebih dari 15 tahun, kami telah melayani ratusan acara mulai dari pesta pernikahan, syukuran, ulang tahun, hingga gathering perusahaan. Semua dimasak segar setiap hari oleh tim juru masak berpengalaman.
                            </Typography>
                        </Stack>
                    </AnimatedBox>

                    {/* Right — facts */}
                    <AnimatedBox delay={200}>
                        <Stack spacing={0}>
                            {facts.map((fact) => (
                                <Box
                                    key={fact.label}
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        py: 2,
                                        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
                                    }}
                                >
                                    <Typography variant="body2" color="text.secondary" fontWeight={500}>
                                        {fact.label}
                                    </Typography>
                                    <Typography variant="body2" color="text.primary" fontWeight={700}>
                                        {fact.value}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>

                        <Box
                            sx={{
                                mt: 4,
                                p: 3,
                                borderRadius: 3,
                                bgcolor: alpha(accent, 0.06),
                                border: `1px solid ${alpha(accent, 0.15)}`,
                            }}
                        >
                            <Typography variant="body2" color="text.secondary" fontStyle="italic" lineHeight={1.7}>
                                &#34;Kami berkomitmen menghadirkan makanan yang tidak hanya lezat, tapi juga higienis, halal, dan tepat waktu — karena momen Anda terlalu berharga untuk dikecewakan.&#34;
                            </Typography>
                            <Typography variant="caption" color="primary.main" fontWeight={700} sx={{ mt: 1, display: 'block' }}>
                                — Ibu Sari, Pendiri Masakan Ibu
                            </Typography>
                        </Box>
                    </AnimatedBox>
                </Box>
            </Container>
        </Box>
    );
};

export default About;
