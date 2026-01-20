document.addEventListener("alpine:init", () => {
  // Magic helper untuk rupiah
  Alpine.magic("rupiah", () => {
    return (number) => {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(number);
    };
  });

  // Data products
  Alpine.data("products", () => ({
    items: [
      { id: 1, name: "Semburat Jingga", img: "1.png", price: 75000 },
      { id: 2, name: "Teduh Pudar", img: "2.png", price: 110000 },
      { id: 3, name: "Gurat Kelam", img: "3.png", price: 85000 },
      { id: 4, name: "Pijar Merona", img: "4.png", price: 120000 },
      { id: 5, name: "Hening Biru", img: "5.png", price: 50000 },
      { id: 6, name: "Lembayung Sutra", img: "6.png", price: 100000 },
    ],
    rupiah(number) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(number);
    },
  }));

  Alpine.store("cart", {
    items: [],
    total: 0,
    quantity: 0,

    add(newItem) {
      const existingItem = this.items.find((item) => item.id === newItem.id);

      if (existingItem) {
        existingItem.quantity++;
      } else {
        this.items.push({ ...newItem, quantity: 1 });
      }

      this.quantity++;
      this.total += newItem.price;
    },

    increase(id) {
      const item = this.items.find((item) => item.id === id);
      if (item) {
        item.quantity++;
        this.quantity++;
        this.total += item.price;
      }
    },

    decrease(id) {
      this.remove(id);
    },

    remove(id) {
      const itemIndex = this.items.findIndex((item) => item.id === id);
      if (itemIndex > -1) {
        const item = this.items[itemIndex];
        this.total -= item.price * item.quantity;
        this.quantity -= item.quantity;
        this.items.splice(itemIndex, 1);
      }
    },

    checkout(formData) {
      if (this.items.length === 0) {
        alert("Keranjang masih kosong!");
        return;
      }

      // Validasi data customer
      if (!formData.name || !formData.phone || !formData.address) {
        alert("Mohon lengkapi data customer!");
        return;
      }

      // Format pesan untuk WhatsApp
      const message = this.formatCheckoutMessage(formData);

      // Nomor WhatsApp tujuan (ganti dengan nomor bisnis Anda)
      const phone = "6289652352433";
      const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

      // Buka WhatsApp di tab baru
      window.open(waUrl, "_blank");

      // Konfirmasi dan reset cart
      setTimeout(() => {
        const confirm = window.confirm("Pesanan sudah dikirim ke WhatsApp!\n\nApakah Anda ingin mengosongkan keranjang?");
        if (confirm) {
          this.items = [];
          this.total = 0;
          this.quantity = 0;
        }
      }, 1000);
    },

    formatCheckoutMessage(formData) {
      const now = new Date();
      const orderDate = now.toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      const orderTime = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      });

      let message = `╔══════════════════════════╗\n`;
      message += `   *PESANAN BARU*\n`;
      message += `   *Kenangan Senja Coffee*\n`;
      message += `╚══════════════════════════╝\n\n`;

      message += `📅 *Tanggal:* ${orderDate}\n`;
      message += `🕐 *Waktu:* ${orderTime}\n\n`;

      message += `👤 *DATA CUSTOMER*\n`;
      message += `━━━━━━━━━━━━━━━━━━━━━\n`;
      message += `Nama     : ${formData.name}\n`;
      message += `Email    : ${formData.email}\n`;
      message += `Telepon  : ${formData.phone}\n`;
      message += `Alamat   : ${formData.address}\n`;

      if (formData.notes && formData.notes.trim() !== "") {
        message += `Catatan  : ${formData.notes}\n`;
      }

      message += `\n☕ *DETAIL PESANAN*\n`;
      message += `━━━━━━━━━━━━━━━━━━━━━\n`;

      this.items.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        message += `${index + 1}. *${item.name}*\n`;
        message += `   ${item.quantity} x Rp ${item.price.toLocaleString("id-ID")}\n`;
        message += `   Subtotal: *Rp ${itemTotal.toLocaleString("id-ID")}*\n\n`;
      });

      message += `━━━━━━━━━━━━━━━━━━━━━\n`;
      message += `💰 *TOTAL PEMBAYARAN*\n`;
      message += `*Rp ${this.total.toLocaleString("id-ID")}*\n`;
      message += `━━━━━━━━━━━━━━━━━━━━━\n\n`;

      message += `📝 _Mohon konfirmasi pesanan ini._\n`;
      message += `_Terima kasih sudah memesan di Kenangan Senja!_ ☕`;

      return message;
    },
  });
});
