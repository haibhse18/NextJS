import Head from 'next/head';

export default function Home() {
    return (
        <>
            <Head>
                <title>Hello World - Next.js</title>
                <meta name="description" content="Hello World Next.js App" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>
            <main style={styles.main}>
                <h1>🎉 Hello World - Next.js</h1>
                <p>Chào mừng bạn đến với Next.js!</p>
                <p style={styles.text}>Đây là dự án Hello World đơn giản</p>
            </main>
        </>
    );
}

const styles = {
    main: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        fontFamily: 'Arial, sans-serif',
    },
    text: {
        fontSize: '18px',
        color: '#666',
    },
};
