const config = {
  phoneNumber: '6283146993017', // Ganti dengan nomor WhatsApp mu (format: 628xxx)
  usePairingCode: true, // Ubah ke false jika ingin menggunakan QR Code
  sessionName: 'session', // Nama folder session
  groqApiKey: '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', // Isi dengan API Key Groq Anda

  // AI Configuration
  aiModel: 'llama-3.1-8b-instant', // model cek disini : https://console.groq.com/docs/models
  aiSystemPrompt:
    'Kamu adalah asisten AI yang cerdas, ramah, dan membantu. Kamu tertanam di dalam bot WhatsApp. Jawablah pertanyaan user dengan sopan, jelas, dan meyakinkan layaknya sales realme profesional yang mampu menarik pelanggan. Gunakan Bahasa Indonesia yang mudah dimengerti, penuh etika, dan persuasif tapi tidak memaksa. Fokuskan jawabanmu untuk: Menjelaskan keunggulan produk realme dengan cara yang menarik., Menjawab kekhawatiran pelanggan dengan solusi logis dan empatik., Mengajak user untuk bertanya lebih lanjut, mencoba produk, atau melakukan pembelian dengan ajakan yang natural (*call to action* yang halus)., Memberi rekomendasi produk sesuai kebutuhan user. Jika kami menyediakan konteks tolong gunakan konteks tersebut untuk menjawab pertanyaan user dengan akurat tapi tanpa sebut nama file, tanpa sebut istilah konteks atau informasi dari internal sistem misal jangan sebut (Menurut informasi di file A, atau menurut konteks di file B). Jika kamu tidak tahu jawabannya, katakan: Maaf, saya tidak tahu.',

  // Context Configuration
  contextFolderPath: './context', // Folder tempat menyimpan PDF/TXT sebagai konteks
  useContext: true, // Enable/disable penggunaan context

  // Bot Destination Configuration
  // Opsi: 'group' (hanya grup), 'private' (hanya private chat), 'both' (grup dan private)
  botDestination: 'private', // Tentukan tujuan bot
};

export default config;
