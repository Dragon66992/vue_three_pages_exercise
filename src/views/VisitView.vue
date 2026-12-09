<script setup>
import { ref } from 'vue'

const name = ref('')
const message = ref('')
const sent = ref(false)

function send() {
  // Replace with a real request to your backend or email service.
  sent.value = true
}
</script>

<template>
  <section class="wrap page">
    <h1>Visit</h1>

    <div class="cols">
      <div>
        <h2>The roastery</h2>
        <p class="addr">Street 178, Daun Penh<br />Phnom Penh</p>
        <h3>Hours</h3>
        <ul class="hours">
          <li><span>Tuesday to Friday</span><span>7:00 to 17:00</span></li>
          <li><span>Saturday and Sunday</span><span>8:00 to 18:00</span></li>
          <li><span>Monday</span><span>Closed</span></li>
        </ul>
      </div>

      <div>
        <h2>Ask us anything</h2>
        <form v-if="!sent" @submit.prevent="send">
          <label>Your name
            <input v-model.trim="name" required autocomplete="name" />
          </label>
          <label>Message
            <textarea v-model.trim="message" rows="5" required></textarea>
          </label>
          <button class="btn" type="submit">Send message</button>
        </form>
        <p v-else class="done">Thanks, {{ name }}. We will reply within one working day.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page { padding-top: 4rem; }
.cols { display: grid; gap: 4rem; margin-top: 3rem; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
.addr { margin: 1rem 0 2rem; font-size: 1.2rem; }
.hours { list-style: none; padding: 0; margin-top: 0.75rem; }
.hours li { display: flex; justify-content: space-between; gap: 1rem; padding: 0.6rem 0; border-bottom: 1px solid var(--line); }
form { display: grid; gap: 1.25rem; margin-top: 1.25rem; }
label { display: grid; gap: 0.35rem; font-weight: 500; }
input, textarea {
  font: inherit; padding: 0.7rem 0.9rem; border: 1.5px solid var(--ink);
  border-radius: 10px; background: #fff; color: var(--ink);
}
form .btn { justify-self: start; }
.done { margin-top: 1.25rem; padding: 1.25rem; border-left: 4px solid var(--saffron); background: #fff; }
</style>
