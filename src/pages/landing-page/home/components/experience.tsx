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

const keunggulan = [
    {
        icon: '🥘',
        title: 'Masak Segar Setiap Hari',
        description: 'Semua menu dimasak fresh di hari acara menggunakan bahan-bahan pilihan berkualitas tinggi. Tidak ada bahan pengawet atau masakan kemarin.',
    },
    {
        icon: '✅',
        title: 'Bersertifikat Halal MUI',
        description: 'Seluruh bahan dan proses produksi telah mendapatkan sertifikasi halal dari Majelis Ulama Indonesia, sehingga aman dan nyaman untuk semua tamu.',
    },
    {
        icon: '⏰',
        title: 'Tepat Waktu & Profesional',
        description: 'Tim kami berpengalaman mengelola logistik acara besar. Kami tiba sebelum waktu yang ditentukan agar persiapan berjalan lancar.',
    },
    {
        icon: '👨‍🍳',
        title: 'Juru Masak Berpengalaman',
        description: 'Tim chef kami memiliki pengalaman lebih dari 10 tahun mengelola katering skala besar dengan standar kebersihan dan cita rasa tinggi.',
    },
    {
        icon: '💰',
        title: 'Harga Terjangkau & Transparan',
        description: 'Paket harga yang jelas tanpa biaya tersembunyi. Kami menyediakan berbagai pilihan paket yang bisa disesuaikan dengan anggaran Anda.',
    },
    {
        icon: '🎯',
        title: 'Layanan Sesuai Kebutuhan',
        description: 'Dari acara kecil 50 orang hingga 2.000 orang, kami siap menyesuaikan menu, dekorasi meja, dan pelayanan sesuai tema acara Anda.',
    },
];

const Experience = () => {
    const theme = useTheme();
    const accent = theme.palette.primary.main;

    return (
        <Box
            component="section"
            id="keunggulan"
            sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}
        >
            <Container maxWidth="lg">
                <AnimatedBox delay={0} sx={{ textAlign: 'center', mb: 7 }}>
                    <Typography
                        variant="overline"
                        sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: 3, fontSize: 12 }}
                    >
                        Keunggulan Kami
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
                        Kenapa memilih{' '}
                        <Box component="span" sx={{ color: accent }}>
                            Masakan Ibu?
                        </Box>
                    </Typography>
                </AnimatedBox>

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
                        gap: 3,
                    }}
                >
                    {keunggulan.map((item, index) => (
                        <AnimatedBox key={item.title} delay={index * 80}>
                            <Box
                                sx={{
                                    p: 3,
                                    height: '100%',
                                    borderRadius: 3,
                                    border: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
                                    bgcolor: 'background.paper',
                                    transition: 'border-color 0.2s, box-shadow 0.2s',
                                    '&:hover': {
                                        borderColor: alpha(accent, 0.4),
                                        boxShadow: `0 4px 20px ${alpha(accent, 0.08)}`,
                                    },
                                }}
                            >
                                <Typography fontSize={32} mb={1.5}>{item.icon}</Typography>
                                <Typography variant="subtitle1" fontWeight={700} color="text.primary" mb={1}>
                                    {item.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                                    {item.description}
                                </Typography>
                            </Box>
                        </AnimatedBox>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default Experience;
