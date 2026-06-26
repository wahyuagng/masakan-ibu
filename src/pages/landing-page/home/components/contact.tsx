import { styled, useTheme, keyframes } from '@mui/material/styles';
import { Box, Link, alpha, Button, Stack, Container, Typography } from '@mui/material';

const fadeUp = keyframes`
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
`;

const AnimatedBox = styled(Box)<{ delay?: number }>(({ delay = 0 }) => ({
    opacity: 0,
    animation: `${fadeUp} 0.6s ease forwards`,
    animationDelay: `${delay}ms`,
}));

const contactItems = [
    {
        label: 'WhatsApp',
        value: '+62 813-1082-6931',
        href: 'https://wa.me/6281310826931',
        icon: '💬',
        description: 'Chat langsung untuk pemesanan & konsultasi',
    },
    {
        label: 'Email',
        value: 'masakanibu@gmail.com',
        href: 'mailto:masakanibu@gmail.com',
        icon: '✉️',
        description: 'Kirim permintaan menu atau penawaran',
    },
    {
        label: 'Lokasi',
        value: 'Jakarta Selatan, DKI Jakarta',
        href: 'https://maps.google.com',
        icon: '📍',
        description: 'Melayani area Jabodetabek',
    },
];

const Contact = () => {
    const theme = useTheme();
    const accent = theme.palette.primary.main;

    return (
        <Box
            component="section"
            id="contact"
            sx={{
                py: { xs: 8, md: 12 },
                bgcolor: 'background.paper',
            }}
        >
            <Container maxWidth="lg">
                {/* Section header */}
                <AnimatedBox delay={0} sx={{ mb: 6, textAlign: 'center' }}>
                    <Typography
                        variant="overline"
                        sx={{
                            color: accent,
                            fontWeight: 700,
                            letterSpacing: 2,
                            fontSize: 12,
                        }}
                    >
                        Hubungi Kami
                    </Typography>
                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 800,
                            mt: 1,
                            mb: 1.5,
                            fontSize: { xs: '1.8rem', md: '2.4rem' },
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Siap{' '}
                        <Box component="span" sx={{ color: accent }}>
                            melayani
                        </Box>{' '}
                        acara Anda
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 460, mx: 'auto' }}>
                        Konsultasikan kebutuhan catering Anda dengan tim kami. Kami siap membantu merencanakan menu terbaik sesuai anggaran dan tema acara.
                    </Typography>
                </AnimatedBox>

                {/* Contact cards */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' },
                        gap: 3,
                        mb: 6,
                    }}
                >
                    {contactItems.map((item, i) => (
                        <AnimatedBox key={item.label} delay={i * 100}>
                            <Link
                                href={item.href}
                                target="_blank"
                                rel="noopener"
                                underline="none"
                                sx={{
                                    display: 'block',
                                    p: 3,
                                    borderRadius: 3,
                                    border: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
                                    bgcolor: 'background.default',
                                    transition: 'border-color 0.2s, box-shadow 0.2s',
                                    '&:hover': {
                                        borderColor: alpha(accent, 0.4),
                                        boxShadow: `0 4px 20px ${alpha(accent, 0.08)}`,
                                    },
                                }}
                            >
                                <Typography fontSize={32} mb={1.5}>{item.icon}</Typography>
                                <Typography variant="subtitle2" fontWeight={700} color="text.primary" mb={0.5}>
                                    {item.label}
                                </Typography>
                                <Typography variant="body2" fontWeight={600} color="primary.main" mb={0.5}>
                                    {item.value}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {item.description}
                                </Typography>
                            </Link>
                        </AnimatedBox>
                    ))}
                </Box>

                {/* CTA Banner */}
                <AnimatedBox delay={400}>
                    <Box
                        sx={{
                            textAlign: 'center',
                            p: { xs: 4, md: 6 },
                            borderRadius: 4,
                            border: `1px solid ${alpha(accent, 0.2)}`,
                            background: `radial-gradient(ellipse at 50% 0%, ${alpha(accent, 0.07)} 0%, transparent 70%)`,
                        }}
                    >
                        <Typography variant="h5" fontWeight={800} color="text.primary" mb={1}>
                            Siap pesan untuk acara Anda?
                        </Typography>
                        <Typography variant="body2" color="text.secondary" mb={3}>
                            Hubungi kami sekarang dan dapatkan konsultasi gratis serta penawaran terbaik.
                        </Typography>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
                            <Button
                                variant="contained"
                                size="large"
                                href="https://wa.me/6281310826931"
                                target="_blank"
                                rel="noopener"
                                sx={{ fontWeight: 700, textTransform: 'none', borderRadius: 2, px: 4 }}
                            >
                                Chat via WhatsApp
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                href="mailto:masakanibu@gmail.com"
                                sx={{
                                    fontWeight: 700,
                                    textTransform: 'none',
                                    borderRadius: 2,
                                    px: 4,
                                    borderColor: alpha(accent, 0.4),
                                    '&:hover': { borderColor: accent },
                                }}
                            >
                                Kirim Email
                            </Button>
                        </Stack>
                    </Box>
                </AnimatedBox>

                {/* Footer note */}
                <AnimatedBox delay={500} sx={{ textAlign: 'center', mt: 6 }}>
                    <Typography variant="caption" color="text.disabled">
                        © {new Date().getFullYear()} Masakan Ibu. Melayani dengan sepenuh hati.
                    </Typography>
                </AnimatedBox>
            </Container>
        </Box>
    );
};

export default Contact;
