import React, { useState } from "react";

const APP_CSS = `
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body,
#root {
  width: 100%;
  min-height: 100%;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
}

button,
input,
textarea {
  font-family: Arial, Helvetica, sans-serif;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
}

:root {
  --gold: #d4af37;
  --gold-light: #f0c75e;
  --gold-dark: #a88416;

  --dark-blue: #061229;
  --dark-blue-two: #071a3d;
  --dark-blue-three: #10254a;

  --light-grey: #e6e6e6;
  --medium-grey: #d6d6d6;
  --dark-grey: #777777;

  --black: #000000;
  --white: #ffffff;

  --hint-background: #eeeeee;
  --hint-border: #d4af37;
}

.app {
  min-height: 100vh;
  width: 100%;
  position: relative;
  transition:
    background 0.3s ease,
    color 0.3s ease;
}

.light-mode {
  background: #e6e6e6;
  color: #000000;
}

.light-mode h1,
.light-mode h2,
.light-mode h3,
.light-mode h4,
.light-mode h5,
.light-mode h6,
.light-mode p,
.light-mode span,
.light-mode label {
  color: #000000;
}

.dark-mode {
  background: #061229;
  color: #ffffff;
}

.dark-mode h1,
.dark-mode h2,
.dark-mode h3,
.dark-mode h4,
.dark-mode h5,
.dark-mode h6,
.dark-mode p,
.dark-mode span,
.dark-mode label {
  color: #ffffff;
}

.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
}

.login-theme-toggle {
  position: fixed;
  right: 25px;
  top: 20px;
  z-index: 50;
}

.login-card {
  width: 450px;
  max-width: 95%;
  padding: 45px;
  border: 2px solid var(--gold);
  border-radius: 18px;
  position: relative;
  z-index: 5;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.25);
}

.light-mode .login-card {
  background: #d6d6d6;
}

.dark-mode .login-card {
  background: #0c1d3d;
}

.login-card h1 {
  text-align: center;
  font-size: 38px;
  margin-bottom: 10px;
}

.login-description {
  text-align: center;
  line-height: 1.5;
  margin-bottom: 30px;
}

.floating-code {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;
}

.floating-code span {
  position: absolute;
  color: rgba(212, 175, 55, 0.25) !important;
  font-family: "Courier New", monospace;
  font-size: 18px;
  white-space: nowrap;
  animation: floatingCode 12s ease-in-out infinite;
}

.floating-code span:nth-child(1) {
  left: 4%;
  top: 12%;
}

.floating-code span:nth-child(2) {
  left: 60%;
  top: 8%;
  animation-delay: 1s;
}

.floating-code span:nth-child(3) {
  left: 15%;
  top: 35%;
  animation-delay: 2s;
}

.floating-code span:nth-child(4) {
  left: 70%;
  top: 30%;
  animation-delay: 3s;
}

.floating-code span:nth-child(5) {
  left: 5%;
  top: 70%;
  animation-delay: 4s;
}

.floating-code span:nth-child(6) {
  left: 60%;
  top: 65%;
  animation-delay: 5s;
}

.floating-code span:nth-child(7) {
  left: 30%;
  top: 88%;
  animation-delay: 6s;
}

@keyframes floatingCode {
  0% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-25px);
  }

  100% {
    transform: translateY(0);
  }
}

.login-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 28px;
}

.login-tab {
  flex: 1;
  min-height: 58px;
  border: 2px solid var(--gold-dark);
  border-radius: 9px;
  background: var(--gold);
  color: #000000;
  font-size: 17px;
  font-weight: 800;
}

.login-tab:hover,
.login-tab.active {
  background: var(--gold-light);
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 800;
}

.input-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
}

.input-label-row label {
  margin-bottom: 0;
}

.field-hint {
  font-size: 11px;
  font-weight: 700;
  opacity: 0.6;
  white-space: nowrap;
}

.input-group input,
.form-field input,
.form-field textarea {
  width: 100%;
  border: 2px solid #777777;
  border-radius: 8px;
  background: #f1f1f1;
  color: #000000;
  outline: none;
}

.input-group input,
.form-field input {
  height: 52px;
  padding: 0 15px;
}

.form-field textarea {
  min-height: 130px;
  padding: 15px;
  resize: vertical;
  line-height: 1.5;
}

.input-group input:focus,
.form-field input:focus,
.form-field textarea:focus {
  border-color: var(--gold);
}

.username-error {
  color: #a00000 !important;
  font-size: 13px;
  font-weight: 800;
  margin-top: 7px;
}

.main-login-button,
.create-account-button {
  width: 100%;
  height: 53px;
  border-radius: 9px;
  font-size: 16px;
  font-weight: 800;
}

.main-login-button {
  border: 2px solid var(--gold-dark);
  background: var(--gold);
  color: #000000;
}

.main-login-button:hover {
  background: var(--gold-light);
}

.create-account-button {
  margin-top: 15px;
  border: 2px solid var(--gold);
  background: transparent;
  color: var(--gold);
}

.light-mode .create-account-button {
  color: #000000;
}

.create-account-button:hover {
  background: var(--gold);
  color: #000000;
}

.top-header {
  width: 100%;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 28px;
  border-bottom: 2px solid var(--gold);
  position: sticky;
  top: 0;
  z-index: 30;
}

.light-mode .top-header {
  background: #d6d6d6;
}

.dark-mode .top-header {
  background: #071a3d;
}

.back-button,
.small-back-button {
  min-height: 43px;
  padding: 0 18px;
  border: 2px solid var(--gold-dark);
  border-radius: 8px;
  background: var(--gold);
  color: #000000;
  font-weight: 800;
}

.back-button:hover,
.small-back-button:hover {
  background: var(--gold-light);
}

.header-center-title {
  font-size: 27px;
  font-weight: 900;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-xp-display {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.user-xp-display strong {
  font-weight: 900;
}

.user-xp-display span,
.student-xp,
.challenge-xp,
.lesson-xp-total strong {
  color: var(--gold) !important;
  font-weight: 900;
}

.profile-button {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid var(--gold);
  background: transparent;
  position: relative;
  overflow: hidden;
}

.person-icon {
  position: absolute;
  top: 4px;
  left: 15px;
  color: var(--gold) !important;
}

.person-body {
  position: absolute;
  bottom: 2px;
  left: 8px;
  color: var(--gold) !important;
  font-size: 25px;
}

.theme-toggle {
  width: 45px;
  height: 43px;
  border: 2px solid var(--gold-dark);
  border-radius: 8px;
  background: var(--gold);
  color: #000000;
  font-weight: 900;
  font-size: 15px;
}

.theme-toggle:hover {
  background: var(--gold-light);
}

.home-container {
  width: min(1100px, 92%);
  margin: 45px auto;
  padding-bottom: 70px;
}

.home-top-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
  margin-bottom: 30px;
}

.page-title {
  font-size: 38px;
  margin-bottom: 8px;
}

.page-subtitle {
  opacity: 0.8;
}

.home-navigation-tabs {
  display: flex;
  gap: 12px;
  align-items: center;
}

.large-gold-tab {
  min-width: 190px;
  min-height: 65px;
  padding: 0 22px;
  border: 2px solid var(--gold-dark);
  border-radius: 10px;
  background: var(--gold);
  color: #000000;
  font-size: 17px;
  font-weight: 900;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
}

.large-gold-tab:hover {
  background: var(--gold-light);
  transform: translateY(-2px);
}

.xp-summary {
  width: 100%;
  min-height: 65px;
  padding: 0 25px;
  margin-bottom: 30px;
  border: 2px solid var(--gold);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.light-mode .xp-summary {
  background: #d6d6d6;
}

.dark-mode .xp-summary {
  background: #10254a;
}

.lesson-sequence {
  display: flex;
  flex-direction: column;
}

.lesson-gold-box {
  width: 100%;
  min-height: 75px;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 15px 25px;
  border: 2px solid var(--gold-dark);
  border-radius: 12px;
  background: var(--gold);
  color: #000000;
  font-size: 20px;
  font-weight: 900;
  text-align: left;
}

.lesson-gold-box:hover {
  background: var(--gold-light);
  transform: translateX(5px);
}

.lesson-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--dark-blue);
  color: #ffffff !important;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.lesson-name {
  color: #000000 !important;
}

.sequence-line {
  width: 4px;
  height: 25px;
  margin-left: 42px;
  background: var(--gold);
}

.lesson-container {
  width: min(1100px, 92%);
  margin: 45px auto;
  padding-bottom: 70px;
}

.lesson-header {
  margin-bottom: 30px;
}

.lesson-header h1 {
  font-size: 38px;
  margin-bottom: 10px;
}

.lesson-header p {
  opacity: 0.8;
}

.lesson-main-tabs {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
}

.lesson-main-tab {
  flex: 1;
  min-height: 70px;
  border: 2px solid var(--gold-dark);
  border-radius: 10px;
  background: var(--gold);
  color: #000000;
  font-size: 20px;
  font-weight: 900;
}

.lesson-main-tab:hover,
.lesson-main-tab.active {
  background: var(--gold-light);
}

.challenge-tab-wrapper {
  flex: 1;
  display: flex;
  gap: 10px;
}

.challenge-tab-wrapper .lesson-main-tab {
  flex: 1;
}

.add-challenge-tab {
  min-width: 175px;
  min-height: 70px;
  border: 2px solid var(--gold-dark);
  border-radius: 10px;
  background: var(--gold);
  color: #000000;
  font-size: 16px;
  font-weight: 900;
}

.add-challenge-tab:hover {
  background: var(--gold-light);
}

.content-dropdown-tabs {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 25px;
}

.content-dropdown {
  width: 100%;
  min-height: 60px;
  padding: 0 22px;
  border: 2px solid var(--gold-dark);
  border-radius: 10px;
  background: var(--gold);
  color: #000000;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: 900;
}

.content-dropdown:hover,
.content-dropdown.active {
  background: var(--gold-light);
}

.content-dropdown span {
  color: #000000 !important;
  font-size: 22px;
}

.lesson-content-card {
  padding: 35px;
  border: 2px solid var(--gold);
  border-radius: 14px;
}

.light-mode .lesson-content-card {
  background: #d6d6d6;
}

.dark-mode .lesson-content-card {
  background: #10254a;
}

.lesson-content-card h2 {
  color: var(--gold) !important;
  margin-bottom: 18px;
  font-size: 28px;
}

.lesson-content-card p {
  line-height: 1.8;
  margin-bottom: 18px;
}

.example-information {
  margin-top: 25px;
  padding: 25px;
  border-left: 5px solid var(--gold);
  border-radius: 10px;
}

.light-mode .example-information {
  background: #c9c9c9;
}

.dark-mode .example-information {
  background: #071a3d;
}

.example-information h3 {
  margin-bottom: 15px;
}

.example-information li {
  margin-bottom: 10px;
  line-height: 1.5;
}

.video-placeholder,
.video-link-container {
  min-height: 250px;
  margin-top: 20px;
  border: 2px solid var(--gold);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 30px;
}

.light-mode .video-placeholder,
.light-mode .video-link-container {
  background: #c7c7c7;
}

.dark-mode .video-placeholder,
.dark-mode .video-link-container {
  background: #071a3d;
}

.video-play {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: var(--gold);
  color: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 27px;
}

.video-link {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  padding: 0 20px;
  border-radius: 8px;
  background: var(--gold);
  color: #000000;
  font-weight: 900;
  text-decoration: none;
}

.java-code {
  width: 100%;
  padding: 25px;
  border-radius: 10px;
  background: #071a3d;
  color: var(--gold);
  font-family: "Courier New", monospace;
  line-height: 1.7;
  overflow-x: auto;
}

.challenge-introduction {
  margin-bottom: 25px;
}

.challenge-introduction h2 {
  font-size: 30px;
  margin-bottom: 12px;
}

.challenge-introduction p {
  line-height: 1.7;
  margin-bottom: 6px;
}

.challenge-list {
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.challenge-card {
  min-height: 120px;
  padding: 20px;
  border: 2px solid var(--gold);
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.light-mode .challenge-card {
  background: #d6d6d6;
}

.dark-mode .challenge-card {
  background: #10254a;
}

.challenge-number {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--gold);
  color: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  flex-shrink: 0;
}

.challenge-details {
  flex: 1;
}

.challenge-details h3 {
  font-size: 22px;
  margin-bottom: 7px;
}

.challenge-details p {
  opacity: 0.85;
  line-height: 1.5;
  margin-bottom: 8px;
}

.challenge-xp {
  display: inline-block;
  margin-top: 2px;
}

.challenge-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 135px;
  flex-shrink: 0;
}

.challenge-hint-button {
  width: 100%;
  min-height: 45px;
  padding: 0 12px;
  border: 2px solid var(--gold-dark);
  border-radius: 8px;
  background: var(--gold);
  color: #000000;
  font-weight: 900;
  transition:
    background 0.2s ease,
    transform 0.2s ease;
}

.challenge-hint-button:hover:not(:disabled) {
  background: var(--gold-light);
  transform: translateY(-2px);
}

.challenge-hint-button:disabled {
  opacity: 0.5;
}

.challenge-hint-box {
  margin-top: 15px;
  padding: 16px 18px;
  border: 2px solid var(--hint-border);
  border-radius: 10px;
}

.light-mode .challenge-hint-box {
  background: var(--hint-background);
}

.dark-mode .challenge-hint-box {
  background: #071a3d;
}

.challenge-hint-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.challenge-hint-title strong {
  color: var(--gold) !important;
  font-size: 17px;
}

.challenge-hint-title span {
  font-size: 18px;
}

.challenge-hint-box p {
  margin: 0;
  line-height: 1.6;
  opacity: 1;
}

.challenge-action {
  width: 100%;
  min-width: 125px;
  min-height: 45px;
  border: 2px solid var(--gold-dark);
  border-radius: 8px;
  background: var(--gold);
  color: #000000;
  font-weight: 900;
}

.challenge-action:hover:not(:disabled) {
  background: var(--gold-light);
}

.challenge-action:disabled {
  opacity: 0.5;
}

.challenge-locked {
  opacity: 0.6;
}

.challenge-completed {
  border-color: var(--gold-light);
}

.lesson-xp-total {
  min-height: 65px;
  margin-top: 25px;
  padding: 0 25px;
  border: 2px solid var(--gold);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.light-mode .lesson-xp-total {
  background: #d6d6d6;
}

.dark-mode .lesson-xp-total {
  background: #10254a;
}

.modal-background {
  position: fixed;
  inset: 0;
  z-index: 500;
  padding: 20px;
  background: rgba(0, 0, 0, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
}

.add-modal {
  width: min(650px, 95%);
  max-height: 90vh;
  overflow-y: auto;
  padding: 32px;
  border: 3px solid var(--gold);
  border-radius: 15px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
}

.light-mode .add-modal {
  background: #e6e6e6;
}

.dark-mode .add-modal {
  background: #071a3d;
}

.modal-heading {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 25px;
}

.modal-heading h2 {
  font-size: 27px;
  margin-bottom: 7px;
}

.modal-heading p {
  opacity: 0.8;
}

.modal-close {
  width: 40px;
  height: 40px;
  border: 2px solid var(--gold);
  border-radius: 8px;
  background: var(--gold);
  color: #000000;
  font-size: 25px;
  font-weight: 900;
  flex-shrink: 0;
}

.form-field {
  margin-bottom: 20px;
}

.form-field label {
  display: block;
  margin-bottom: 8px;
  font-weight: 900;
}

.form-help-text {
  display: block;
  margin-top: 7px;
  color: #777777 !important;
  line-height: 1.4;
}

.dark-mode .form-help-text {
  color: #bbbbbb !important;
}

.code-input {
  font-family: "Courier New", monospace;
}

.modal-actions {
  display: flex;
  gap: 15px;
  margin-top: 25px;
}

.modal-actions button {
  flex: 1;
  min-height: 50px;
}

.leaderboard-container {
  width: min(1000px, 92%);
  margin: 50px auto;
  padding-bottom: 70px;
}

.leaderboard-heading {
  margin-bottom: 30px;
}

.leaderboard-heading h1 {
  font-size: 38px;
  margin-bottom: 10px;
}

.leaderboard-heading p {
  opacity: 0.8;
}

.leaderboard-card {
  border: 2px solid var(--gold);
  border-radius: 14px;
  overflow: hidden;
}

.leaderboard-header-row,
.leaderboard-student-row {
  display: grid;
  grid-template-columns: 120px 1fr 160px;
  align-items: center;
  gap: 20px;
  padding: 20px 25px;
}

.leaderboard-header-row {
  background: var(--gold);
  color: #000000;
  font-weight: 900;
}

.leaderboard-header-row span {
  color: #000000 !important;
}

.leaderboard-student-row {
  border-top: 1px solid #888888;
}

.light-mode .leaderboard-student-row {
  background: #d6d6d6;
}

.dark-mode .leaderboard-student-row {
  background: #10254a;
}

.leaderboard-student-row.current-user {
  border: 2px solid var(--gold);
}

.rank-number {
  font-weight: 900;
}

.student-name {
  font-weight: 800;
}

.student-name small {
  color: var(--gold) !important;
}

.profile-panel {
  position: fixed;
  top: 90px;
  right: 25px;
  width: 300px;
  padding: 25px;
  border: 2px solid var(--gold);
  border-radius: 12px;
  z-index: 100;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
}

.light-mode .profile-panel {
  background: #d6d6d6;
}

.dark-mode .profile-panel {
  background: #10254a;
}

.profile-panel-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.profile-panel-header > div:last-child {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.profile-panel-header span:last-child {
  color: var(--gold) !important;
  font-weight: 900;
}

.large-profile-icon {
  width: 55px;
  height: 55px;
  border: 2px solid var(--gold);
  border-radius: 50%;
  position: relative;
}

.large-person-head {
  position: absolute;
  top: 5px;
  left: 19px;
  color: var(--gold) !important;
}

.large-person-body {
  position: absolute;
  bottom: 3px;
  left: 11px;
  color: var(--gold) !important;
  font-size: 30px;
}

.profile-gold-option {
  width: 100%;
  height: 50px;
  margin-top: 10px;
  border: 2px solid var(--gold-dark);
  border-radius: 8px;
  background: var(--gold);
  color: #000000;
  font-weight: 900;
}

.profile-gold-option:hover {
  background: var(--gold-light);
}

.settings-container {
  width: min(800px, 92%);
  margin: 50px auto;
}

.settings-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30px;
}

.settings-heading h1 {
  font-size: 36px;
}

.settings-options {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.settings-gold-tab {
  width: 100%;
  min-height: 70px;
  border: 2px solid var(--gold-dark);
  border-radius: 10px;
  background: var(--gold);
  color: #000000;
  font-size: 19px;
  font-weight: 900;
}

.settings-gold-tab:hover {
  background: var(--gold-light);
}

.account-settings-container {
  width: min(1000px, 92%);
  margin: 45px auto;
  padding-bottom: 70px;
}

.account-settings-heading {
  display: flex;
  align-items: center;
  gap: 25px;
  margin-bottom: 35px;
}

.account-settings-heading h1 {
  font-size: 36px;
}

.account-information {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.account-information-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
  padding: 30px;
  border-left: 6px solid var(--gold);
  border-radius: 12px;
}

.light-mode .account-information-row {
  background: #d6d6d6;
}

.dark-mode .account-information-row {
  background: #10254a;
}

.account-explanation {
  flex: 1;
}

.account-explanation h2 {
  color: var(--gold) !important;
  margin-bottom: 15px;
}

.account-explanation p {
  line-height: 1.8;
  margin-bottom: 12px;
}

.account-explanation p:last-child {
  margin-bottom: 0;
}

.account-action-container {
  width: 220px;
  flex-shrink: 0;
  display: flex;
  justify-content: flex-end;
}

.account-gold-tab {
  width: 100%;
  min-height: 70px;
  border: 2px solid var(--gold-dark);
  border-radius: 10px;
  background: var(--gold);
  color: #000000;
  font-size: 18px;
  font-weight: 900;
}

.account-gold-tab:hover {
  background: var(--gold-light);
}

.delete-tab {
  background: #c9a227;
}

.delete-tab:hover {
  background: var(--gold-light);
}

.confirmation-modal {
  width: min(520px, 95%);
  padding: 35px;
  border: 3px solid var(--gold);
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
}

.light-mode .confirmation-modal {
  background: #e6e6e6;
}

.dark-mode .confirmation-modal {
  background: #071a3d;
}

.modal-gold-symbol {
  width: 55px;
  height: 55px;
  margin: 0 auto 18px;
  border-radius: 50%;
  background: var(--gold);
  color: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 900;
}

.confirmation-modal h2 {
  margin-bottom: 15px;
}

.confirmation-modal p {
  line-height: 1.7;
  margin-bottom: 25px;
}

.confirmation-buttons {
  display: flex;
  gap: 15px;
}

.cancel-button,
.confirm-button {
  flex: 1;
  min-height: 50px;
  border-radius: 8px;
  font-weight: 900;
}

.cancel-button {
  border: 2px solid var(--gold);
  background: transparent;
  color: var(--gold);
}

.light-mode .cancel-button {
  color: #000000;
}

.cancel-button:hover {
  background: var(--gold);
  color: #000000;
}

.confirm-button {
  border: 2px solid var(--gold-dark);
  background: var(--gold);
  color: #000000;
}

.confirm-button:hover {
  background: var(--gold-light);
}

::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #cfcfcf;
}

::-webkit-scrollbar-thumb {
  background: var(--gold);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--gold-dark);
}

@media (max-width: 850px) {
  .home-top-section {
    flex-direction: column;
    align-items: stretch;
  }

  .home-navigation-tabs {
    width: 100%;
  }

  .large-gold-tab {
    flex: 1;
  }

  .challenge-tab-wrapper {
    flex-direction: column;
  }

  .add-challenge-tab {
    width: 100%;
  }

  .account-information-row {
    align-items: stretch;
  }

  .account-action-container {
    width: 200px;
  }
}

@media (max-width: 700px) {
  .top-header {
    padding: 12px 15px;
  }

  .header-center-title {
    display: none;
  }

  .user-xp-display {
    display: none;
  }

  .lesson-main-tabs {
    flex-direction: column;
  }

  .leaderboard-header-row,
  .leaderboard-student-row {
    grid-template-columns: 60px 1fr 90px;
    gap: 10px;
    padding: 17px 12px;
  }

  .challenge-card {
    flex-wrap: wrap;
    align-items: flex-start;
  }

  .challenge-details {
    width: calc(100% - 75px);
  }

  .challenge-actions {
    width: 100%;
    flex-direction: row;
  }

  .challenge-actions button {
    flex: 1;
  }

  .account-information-row {
    flex-direction: column;
  }

  .account-action-container {
    width: 100%;
  }
}

@media (max-width: 550px) {
  .login-card {
    padding: 28px 20px;
  }

  .login-tabs {
    flex-direction: column;
  }

  .home-navigation-tabs {
    flex-direction: column;
  }

  .large-gold-tab {
    width: 100%;
  }

  .lesson-gold-box {
    font-size: 16px;
    padding: 13px;
  }

  .lesson-content-card {
    padding: 22px;
  }

  .profile-panel {
    right: 10px;
    width: calc(100% - 20px);
  }

  .modal-actions,
  .confirmation-buttons {
    flex-direction: column;
  }

  .account-settings-heading {
    flex-direction: column;
    align-items: flex-start;
  }

  .challenge-actions {
    flex-direction: column;
  }

  .challenge-actions button {
    width: 100%;
  }
}

@media (max-width: 400px) {
  .back-button {
    min-width: 75px;
    padding: 0 10px;
  }

  .theme-toggle {
    width: 40px;
  }

  .lesson-number {
    width: 34px;
    height: 34px;
  }

  .xp-summary {
    padding: 0 15px;
    font-size: 14px;
  }

  .challenge-card {
    padding: 15px;
  }

  .challenge-number {
    width: 45px;
    height: 45px;
  }
}

`;

function GlobalStyles() {
  return <style>{APP_CSS}</style>;
}

const DEFAULT_LESSONS = [
  {
    id: 1,
    title: "Basics of Programming",
    reading:
      "Learn the fundamental concepts of programming and how Java programs are structured.",
    video: "",
    examples: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}`,
  },
  {
    id: 2,
    title: "Selection",
    reading:
      "Selection allows a program to make decisions using conditions such as if, else if and else.",
    video: "",
    examples: `int score = 75;

if (score >= 50) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}`,
  },
  {
    id: 3,
    title: "Iteration",
    reading:
      "Iteration allows a program to repeat instructions using loops such as for, while and do-while.",
    video: "",
    examples: `for (int i = 0; i < 10; i++) {
    System.out.println(i);
}`,
  },
  {
    id: 4,
    title: "Strings",
    reading:
      "Strings are used to store sequences of characters in Java.",
    video: "",
    examples: `String name = "Java";

System.out.println(name);
System.out.println(name.length());`,
  },
  {
    id: 5,
    title: "Functions",
    reading:
      "Methods allow Java programs to organise reusable pieces of code.",
    video: "",
    examples: `public static int add(int a, int b) {
    return a + b;
}`,
  },
  {
    id: 6,
    title: "Testing",
    reading:
      "Testing helps programmers verify that their programs behave as expected.",
    video: "",
    examples: `int result = 10 + 5;

if (result == 15) {
    System.out.println("Test passed");
}`,
  },
  {
    id: 7,
    title: "Arrays",
    reading:
      "Arrays allow Java programs to store multiple values of the same type.",
    video: "",
    examples: `int[] numbers = {10, 20, 30, 40};

System.out.println(numbers[0]);`,
  },
];

const DEFAULT_CHALLENGES = [
  {
    id: 1,
    title: "Quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "Read the question carefully and remember the basic Java concepts covered in this lesson.",
  },
  {
    id: 2,
    title: "True or False",
    description:
      "Test your knowledge with True or False questions.",
    xp: 20,
    hint:
      "Think about whether the statement follows the Java rules you learned in the lesson.",
  },
  {
    id: 3,
    title: "Fill in the Blank",
    description:
      "Complete the missing parts of Java code.",
    xp: 30,
    hint:
      "Look at the code around the blank and identify which Java keyword, variable, operator or value belongs there.",
  },
  {
    id: 4,
    title: "Identify the Error",
    description:
      "Find and correct errors in Java code.",
    xp: 30,
    hint:
      "Check the code carefully for syntax errors, incorrect keywords, missing symbols and incorrect variable usage.",
  },
];

// Minimum number of characters required for a valid password.
const MIN_PASSWORD_LENGTH = 4;

// Maximum number of characters allowed for a username.
const MAX_USERNAME_LENGTH = 15;

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const [loggedIn, setLoggedIn] = useState(false);

  const [loginType, setLoginType] = useState("Student");

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");

  const [passwordError, setPasswordError] = useState("");

  const [currentPage, setCurrentPage] = useState("home");

  const [selectedLesson, setSelectedLesson] = useState(null);

  const [lessons, setLessons] = useState(DEFAULT_LESSONS);

  const [challenges, setChallenges] = useState(DEFAULT_CHALLENGES);

  const [lessonContentTab, setLessonContentTab] = useState("Reading");

  const [lessonTab, setLessonTab] = useState("lessons");

  const [xp, setXp] = useState(0);

  const [completedChallenges, setCompletedChallenges] = useState({});

  const [profileOpen, setProfileOpen] = useState(false);

  const [settingsOpen, setSettingsOpen] = useState(false);

  const [accountSettingsOpen, setAccountSettingsOpen] = useState(false);

  const [confirmation, setConfirmation] = useState(null);

  const [showAddSection, setShowAddSection] = useState(false);

  const [showAddChallenge, setShowAddChallenge] = useState(false);

  const [newSection, setNewSection] = useState({
    title: "",
    reading: "",
    video: "",
    examples: "",
  });

  const [newChallenge, setNewChallenge] = useState({
    title: "",
    description: "",
    xp: 10,
    hint: "",
  });

  const handleUsernameChange = (event) => {
    const value = event.target.value;

    setUsername(value);

    if (value.length > MAX_USERNAME_LENGTH) {
      setUsernameError(
        "Username cannot be more than " + MAX_USERNAME_LENGTH + " characters."
      );
    } else {
      setUsernameError("");
    }
  };

  const handlePasswordChange = (event) => {
    const value = event.target.value;

    setPassword(value);

    if (value.length > 0 && value.length < MIN_PASSWORD_LENGTH) {
      setPasswordError(
        "Password must be at least " + MIN_PASSWORD_LENGTH + " characters."
      );
    } else {
      setPasswordError("");
    }
  };

  const handleLogin = (event) => {
    event.preventDefault();

    if (!username) {
      setUsernameError("Username is required.");
      return;
    }

    if (username.length > MAX_USERNAME_LENGTH) {
      setUsernameError(
        "Username cannot be more than " + MAX_USERNAME_LENGTH + " characters."
      );
      return;
    }

    if (!password) {
      setPasswordError("Password is required.");
      return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      setPasswordError(
        "Password must be at least " + MIN_PASSWORD_LENGTH + " characters."
      );
      return;
    }

    setUsernameError("");
    setPasswordError("");

    setLoggedIn(true);
    setCurrentPage("home");
  };

  const openLesson = (lesson) => {
    setSelectedLesson(lesson);
    setCurrentPage("lesson");
    setLessonTab("lessons");
    setLessonContentTab("Reading");

    setProfileOpen(false);
    setSettingsOpen(false);
    setAccountSettingsOpen(false);
    setShowAddSection(false);
    setShowAddChallenge(false);
  };

  const openLeaderboard = () => {
    setCurrentPage("leaderboard");
    setSelectedLesson(null);

    setProfileOpen(false);
    setSettingsOpen(false);
    setAccountSettingsOpen(false);
    setShowAddSection(false);
    setShowAddChallenge(false);
  };

  const openAddSection = () => {
    setShowAddSection(true);
  };

  const openAddChallenge = () => {
    setShowAddChallenge(true);
  };

  const goBack = () => {
    if (showAddSection) {
      setShowAddSection(false);
      return;
    }

    if (showAddChallenge) {
      setShowAddChallenge(false);
      return;
    }

    if (accountSettingsOpen) {
      setAccountSettingsOpen(false);
      setSettingsOpen(true);
      return;
    }

    if (settingsOpen) {
      setSettingsOpen(false);
      setProfileOpen(true);
      return;
    }

    if (profileOpen) {
      setProfileOpen(false);
      return;
    }

    if (selectedLesson) {
      setSelectedLesson(null);
      setCurrentPage("home");
      return;
    }

    if (currentPage === "leaderboard") {
      setCurrentPage("home");
      return;
    }

    setCurrentPage("home");
  };

  const openProfile = () => {
    setProfileOpen(true);
    setSettingsOpen(false);
    setAccountSettingsOpen(false);
  };

  const openSettings = () => {
    setProfileOpen(false);
    setSettingsOpen(true);
    setAccountSettingsOpen(false);
  };

  const openAccountSettings = () => {
    setSettingsOpen(false);
    setAccountSettingsOpen(true);
  };

  const completeChallenge = (challengeId) => {
    if (!selectedLesson) {
      return;
    }

    const key = selectedLesson.id;

    const currentProgress = completedChallenges[key] || [];

    if (currentProgress.includes(challengeId)) {
      return;
    }

    const updatedProgress = [...currentProgress, challengeId];

    setCompletedChallenges((previous) => ({
      ...previous,
      [key]: updatedProgress,
    }));

    const challenge = challenges.find((item) => item.id === challengeId);

    if (challenge) {
      setXp((previous) =>
        Math.min(previous + Number(challenge.xp), lessons.length * 100)
      );
    }
  };

  const isChallengeUnlocked = (challengeId) => {
    if (!selectedLesson) {
      return false;
    }

    if (challengeId === 1 || challengeId === 2) {
      return true;
    }

    const progress = completedChallenges[selectedLesson.id] || [];

    if (challengeId === 3) {
      return progress.includes(1) || progress.includes(2);
    }

    if (challengeId === 4) {
      const firstThree = [1, 2, 3].filter((id) => progress.includes(id));

      return firstThree.length >= 2;
    }

    return true;
  };

  const addSection = (event) => {
    event.preventDefault();

    if (!newSection.title.trim()) {
      return;
    }

    const section = {
      id: Date.now(),
      title: newSection.title.trim(),
      reading:
        newSection.reading.trim() ||
        "Reading content will be available soon.",
      video: newSection.video.trim(),
      examples:
        newSection.examples.trim() || "// Example will be added soon.",
    };

    setLessons((previous) => [...previous, section]);

    setNewSection({
      title: "",
      reading: "",
      video: "",
      examples: "",
    });

    setShowAddSection(false);
  };

  const addChallenge = (event) => {
    event.preventDefault();

    if (!newChallenge.title.trim()) {
      return;
    }

    const challenge = {
      id:
        challenges.length > 0
          ? Math.max(...challenges.map((item) => item.id)) + 1
          : 1,
      title: newChallenge.title.trim(),
      description:
        newChallenge.description.trim() || "Complete this challenge.",
      xp: Number(newChallenge.xp) || 10,
      hint:
        newChallenge.hint.trim() ||
        "Review the lesson material and look carefully at the question.",
    };

    setChallenges((previous) => [...previous, challenge]);

    setNewChallenge({
      title: "",
      description: "",
      xp: 10,
      hint: "",
    });

    setShowAddChallenge(false);
  };

  const requestLogout = () => {
    setConfirmation({
      type: "logout",
      title: "Log Out",
      message:
        "Are you sure you want to log out? Your account information and learning progress will remain saved.",
    });
  };

  const requestDisable = () => {
    setConfirmation({
      type: "disable",
      title: "Disable Account",
      message:
        "Disabling your account will temporarily stop access to your account. Your information, XP and learning progress will be saved.",
    });
  };

  const requestDelete = () => {
    setConfirmation({
      type: "delete",
      title: "Delete Account",
      message:
        "Deleting your account will permanently remove your account information, XP and learning progress from the database. This action cannot be undone.",
    });
  };

  const confirmAction = () => {
    if (!confirmation) {
      return;
    }

    if (confirmation.type === "logout" || confirmation.type === "disable") {
      setLoggedIn(false);
      setSelectedLesson(null);
      setCurrentPage("home");
      setProfileOpen(false);
      setSettingsOpen(false);
      setAccountSettingsOpen(false);
      setConfirmation(null);
      return;
    }

    if (confirmation.type === "delete") {
      setLoggedIn(false);
      setSelectedLesson(null);
      setCurrentPage("home");
      setProfileOpen(false);
      setSettingsOpen(false);
      setAccountSettingsOpen(false);

      setUsername("");
      setPassword("");
      setXp(0);
      setCompletedChallenges({});

      setConfirmation(null);
    }
  };

  if (!loggedIn) {
    return (
      <LoginPage
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        loginType={loginType}
        setLoginType={setLoginType}
        username={username}
        password={password}
        usernameError={usernameError}
        passwordError={passwordError}
        handleUsernameChange={handleUsernameChange}
        handlePasswordChange={handlePasswordChange}
        handleLogin={handleLogin}
      />
    );
  }

  return (
    <div className={"app " + (darkMode ? "dark-mode" : "light-mode")}>
      <GlobalStyles />
      <Header
        username={username}
        xp={xp}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onBack={goBack}
        onProfile={openProfile}
      />

      {profileOpen && (
        <ProfilePanel
          username={username}
          xp={xp}
          onSettings={openSettings}
          onLogout={requestLogout}
        />
      )}

      {settingsOpen && (
        <SettingsPanel
          onBack={goBack}
          onAccountSettings={openAccountSettings}
          onLogout={requestLogout}
        />
      )}

      {accountSettingsOpen && (
        <AccountSettings
          onBack={goBack}
          onDisable={requestDisable}
          onDelete={requestDelete}
        />
      )}

      {!profileOpen &&
        !settingsOpen &&
        !accountSettingsOpen &&
        currentPage === "home" && (
          <>
            <HomePage
              lessons={lessons}
              xp={xp}
              isLecturer={loginType === "Lecturer"}
              onLesson={openLesson}
              onLeaderboard={openLeaderboard}
              onAddSection={openAddSection}
            />

            {showAddSection && (
              <AddSectionModal
                section={newSection}
                setSection={setNewSection}
                onClose={() => setShowAddSection(false)}
                onAdd={addSection}
              />
            )}
          </>
        )}

      {!profileOpen &&
        !settingsOpen &&
        !accountSettingsOpen &&
        currentPage === "leaderboard" && (
          <LeaderboardPage username={username} xp={xp} />
        )}

      {!profileOpen &&
        !settingsOpen &&
        !accountSettingsOpen &&
        currentPage === "lesson" &&
        selectedLesson && (
          <>
            <LessonPage
              lesson={selectedLesson}
              challenges={challenges}
              completedChallenges={
                completedChallenges[selectedLesson.id] || []
              }
              lessonTab={lessonTab}
              setLessonTab={setLessonTab}
              lessonContentTab={lessonContentTab}
              setLessonContentTab={setLessonContentTab}
              isChallengeUnlocked={isChallengeUnlocked}
              onCompleteChallenge={completeChallenge}
              isLecturer={loginType === "Lecturer"}
              onAddChallenge={openAddChallenge}
            />

            {showAddChallenge && (
              <AddChallengeModal
                challenge={newChallenge}
                setChallenge={setNewChallenge}
                onClose={() => setShowAddChallenge(false)}
                onAdd={addChallenge}
              />
            )}
          </>
        )}

      {confirmation && (
        <ConfirmationModal
          title={confirmation.title}
          message={confirmation.message}
          onCancel={() => setConfirmation(null)}
          onConfirm={confirmAction}
        />
      )}
    </div>
  );
}

/* =========================================================
   LOGIN
========================================================= */

function LoginPage({
  darkMode,
  setDarkMode,
  loginType,
  setLoginType,
  username,
  password,
  usernameError,
  passwordError,
  handleUsernameChange,
  handlePasswordChange,
  handleLogin,
}) {
  return (
    <div className={"app login-page " + (darkMode ? "dark-mode" : "light-mode")}>
      <GlobalStyles />
      <button
        className="theme-toggle login-theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light" : "☾ Dark"}
      </button>

      <div className="floating-code">
        <span>System.out.println(Ctrl_Alt_Elite);</span>
        <span>System.out.println(Ctrl_Alt_Elite);</span>
        <span>System.out.println(Ctrl_Alt_Elite);</span>
        <span>System.out.println(Ctrl_Alt_Elite);</span>
        <span>System.out.println(Ctrl_Alt_Elite);</span>
        <span>System.out.println(Ctrl_Alt_Elite);</span>
        <span>System.out.println(Ctrl_Alt_Elite);</span>
      </div>

      <div className="login-card">
        <h1>Java Learning</h1>

        <p className="login-description">
          Learn Java, complete challenges and earn XP.
        </p>

        <div className="login-tabs">
          <button
            className={loginType === "Student" ? "login-tab active" : "login-tab"}
            onClick={() => setLoginType("Student")}
          >
            Student
          </button>

          <button
            className={loginType === "Lecturer" ? "login-tab active" : "login-tab"}
            onClick={() => setLoginType("Lecturer")}
          >
            Lecturer
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <div className="input-label-row">
              <label>Username</label>
              <span className="field-hint">Max 15 characters</span>
            </div>

            <input
              type="text"
              value={username}
              maxLength={16}
              onChange={handleUsernameChange}
              placeholder="Enter username"
            />

            {usernameError && (
              <p className="username-error">{usernameError}</p>
            )}
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label>Password</label>
              <span className="field-hint">Min 4 characters</span>
            </div>

            <input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter password"
            />

            {passwordError && (
              <p className="username-error">{passwordError}</p>
            )}
          </div>

          <button type="submit" className="main-login-button">
            Login as {loginType}
          </button>
        </form>

        <button className="create-account-button">Create Account</button>
      </div>
    </div>
  );
}

/* =========================================================
   HEADER
========================================================= */

function Header({ username, xp, darkMode, setDarkMode, onBack, onProfile }) {
  return (
    <header className="top-header">
      <button className="back-button" onClick={onBack}>
        ← Back
      </button>

      <div className="header-center-title">Java Learning</div>

      <div className="header-actions">
        <div className="user-xp-display">
          <strong>{username}</strong>
          <span>{xp} XP</span>
        </div>

        <button className="profile-button" onClick={onProfile}>
          <span className="person-icon">●</span>
          <span className="person-body">◢</span>
        </button>

        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀" : "☾"}
        </button>
      </div>
    </header>
  );
}

/* =========================================================
   HOME
========================================================= */

function HomePage({ lessons, xp, isLecturer, onLesson, onLeaderboard, onAddSection }) {
  return (
    <main className="home-container">
      <div className="home-top-section">
        <div>
          <h1 className="page-title">Java Learning</h1>
          <p className="page-subtitle">Choose a lesson to begin learning.</p>
        </div>

        <div className="home-navigation-tabs">
          <button className="large-gold-tab" onClick={onLeaderboard}>
            Leaderboard
          </button>

          {isLecturer && (
            <button className="large-gold-tab" onClick={onAddSection}>
              + Add Section
            </button>
          )}
        </div>
      </div>

      <div className="xp-summary">
        <span>Your Progress</span>
        <strong>
          {xp} / {lessons.length * 100} XP
        </strong>
      </div>

      <div className="lesson-sequence">
        {lessons.map((lesson, index) => (
          <React.Fragment key={lesson.id}>
            <button className="lesson-gold-box" onClick={() => onLesson(lesson)}>
              <span className="lesson-number">{index + 1}</span>
              <span className="lesson-name">{lesson.title}</span>
            </button>

            {index < lessons.length - 1 && (
              <div className="sequence-line" />
            )}
          </React.Fragment>
        ))}
      </div>
    </main>
  );
}

/* =========================================================
   LESSON
========================================================= */

function LessonPage({
  lesson,
  challenges,
  completedChallenges,
  lessonTab,
  setLessonTab,
  lessonContentTab,
  setLessonContentTab,
  isChallengeUnlocked,
  onCompleteChallenge,
  isLecturer,
  onAddChallenge,
}) {
  return (
    <main className="lesson-container">
      <div className="lesson-header">
        <h1>{lesson.title}</h1>
        <p>Complete the challenges to earn XP from this lesson.</p>
      </div>

      <div className="lesson-main-tabs">
        <button
          className={lessonTab === "lessons" ? "lesson-main-tab active" : "lesson-main-tab"}
          onClick={() => setLessonTab("lessons")}
        >
          Lessons
        </button>

        <div className="challenge-tab-wrapper">
          <button
            className={lessonTab === "challenges" ? "lesson-main-tab active" : "lesson-main-tab"}
            onClick={() => setLessonTab("challenges")}
          >
            Challenges
          </button>

          {isLecturer && (
            <button className="add-challenge-tab" onClick={onAddChallenge}>
              + Add Challenges
            </button>
          )}
        </div>
      </div>

      {lessonTab === "lessons" && (
        <LessonsSection
          lesson={lesson}
          contentTab={lessonContentTab}
          setContentTab={setLessonContentTab}
        />
      )}

      {lessonTab === "challenges" && (
        <ChallengesSection
          challenges={challenges}
          completedChallenges={completedChallenges}
          isChallengeUnlocked={isChallengeUnlocked}
          onCompleteChallenge={onCompleteChallenge}
        />
      )}
    </main>
  );
}

/* =========================================================
   LESSON CONTENT
========================================================= */

function LessonsSection({ lesson, contentTab, setContentTab }) {
  return (
    <section className="lessons-section">
      <div className="content-dropdown-tabs">
        <button
          className={contentTab === "Reading" ? "content-dropdown active" : "content-dropdown"}
          onClick={() => setContentTab("Reading")}
        >
          Reading
          <span>⌄</span>
        </button>

        <button
          className={contentTab === "Video" ? "content-dropdown active" : "content-dropdown"}
          onClick={() => setContentTab("Video")}
        >
          Video
          <span>⌄</span>
        </button>

        <button
          className={contentTab === "Examples" ? "content-dropdown active" : "content-dropdown"}
          onClick={() => setContentTab("Examples")}
        >
          Examples
        </button>
      </div>

      <div className="lesson-content-card">
        {contentTab === "Reading" && (
          <>
            <h2>Reading</h2>
            <p>{lesson.reading}</p>

            <div className="example-information">
              <h3>What you will learn</h3>
              <ul>
                <li>Understand the main concepts.</li>
                <li>Learn how the concepts work in Java.</li>
                <li>Apply the concepts to programming problems.</li>
                <li>Recognise common programming mistakes.</li>
                <li>Prepare for the challenges.</li>
              </ul>
            </div>
          </>
        )}

        {contentTab === "Video" && (
          <>
            <h2>Video</h2>

            {lesson.video ? (
              <div className="video-link-container">
                <p>Video available:</p>
                <a
                  href={lesson.video}
                  target="_blank"
                  rel="noreferrer"
                  className="video-link"
                >
                  Open Lesson Video
                </a>
              </div>
            ) : (
              <div className="video-placeholder">
                <div className="video-play">▶</div>
                <span>No video has been added yet.</span>
              </div>
            )}
          </>
        )}

        {contentTab === "Examples" && (
          <>
            <h2>Examples</h2>
            <p>Study the Java example below:</p>
            <pre className="java-code">{lesson.examples}</pre>
          </>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   CHALLENGES
========================================================= */

function ChallengesSection({
  challenges,
  completedChallenges,
  isChallengeUnlocked,
  onCompleteChallenge,
}) {
  return (
    <section className="challenges-section">
      <div className="challenge-introduction">
        <h2>Challenges</h2>
        <p>The first two challenges are unlocked automatically.</p>
        <p>Challenge 3 opens after completing either of the first two.</p>
        <p>Challenge 4 opens after completing any two of the first three.</p>
      </div>

      <div className="challenge-list">
        {challenges.map((challenge) => {
          const unlocked = isChallengeUnlocked(challenge.id);
          const completed = completedChallenges.includes(challenge.id);

          return (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              unlocked={unlocked}
              completed={completed}
              onComplete={() => onCompleteChallenge(challenge.id)}
            />
          );
        })}
      </div>

      <div className="lesson-xp-total">
        <span>Standard XP from one lesson</span>
        <strong>100 XP</strong>
      </div>
    </section>
  );
}

/* =========================================================
   CHALLENGE CARD WITH HINT
========================================================= */

function ChallengeCard({ challenge, unlocked, completed, onComplete }) {
  const [hintVisible, setHintVisible] = useState(false);

  const handleHint = () => {
    setHintVisible((previous) => !previous);
  };

  return (
    <div
      className={
        "challenge-card " +
        (!unlocked ? "challenge-locked " : "") +
        (completed ? "challenge-completed" : "")
      }
    >
      <div className="challenge-number">{unlocked ? challenge.id : "🔒"}</div>

      <div className="challenge-details">
        <h3>{challenge.title}</h3>
        <p>{challenge.description}</p>
        <span className="challenge-xp">+{challenge.xp} XP</span>

        {hintVisible && (
          <div className="challenge-hint">
            <strong>💡 Hint</strong>
            <p>
              {challenge.hint ||
                "Review the lesson material carefully and try to identify the key concept being tested."}
            </p>
          </div>
        )}
      </div>

      <div className="challenge-actions">
        <button
          className="challenge-hint-button"
          disabled={!unlocked}
          onClick={handleHint}
        >
          {hintVisible ? "Hide Hint" : "💡 Hint"}
        </button>

        <button
          className="challenge-action"
          disabled={!unlocked || completed}
          onClick={onComplete}
        >
          {completed ? "Completed" : unlocked ? "Complete" : "Locked"}
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   ADD SECTION MODAL
========================================================= */

function AddSectionModal({ section, setSection, onClose, onAdd }) {
  return (
    <div className="modal-background">
      <div className="add-modal">
        <div className="modal-heading">
          <div>
            <h2>Add New Section</h2>
            <p>Create a new Java learning section.</p>
          </div>

          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={onAdd}>
          <div className="form-field">
            <label>Section Name</label>
            <input
              type="text"
              value={section.title}
              onChange={(event) =>
                setSection({ ...section, title: event.target.value })
              }
              placeholder="e.g. Object Oriented Programming"
            />
          </div>

          <div className="form-field">
            <label>Reading</label>
            <textarea
              value={section.reading}
              onChange={(event) =>
                setSection({ ...section, reading: event.target.value })
              }
              placeholder="Enter the reading material..."
            />
          </div>

          <div className="form-field">
            <label>Video Link</label>
            <input
              type="url"
              value={section.video}
              onChange={(event) =>
                setSection({ ...section, video: event.target.value })
              }
              placeholder="https://..."
            />
          </div>

          <div className="form-field">
            <label>Examples</label>
            <textarea
              className="code-input"
              value={section.examples}
              onChange={(event) =>
                setSection({ ...section, examples: event.target.value })
              }
              placeholder="Enter Java examples..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="confirm-button">
              Add Section
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
   ADD CHALLENGE MODAL
========================================================= */

function AddChallengeModal({ challenge, setChallenge, onClose, onAdd }) {
  return (
    <div className="modal-background">
      <div className="add-modal">
        <div className="modal-heading">
          <div>
            <h2>Add New Challenge</h2>
            <p>Create a new challenge for students.</p>
          </div>

          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={onAdd}>
          <div className="form-field">
            <label>Challenge Name</label>
            <input
              type="text"
              value={challenge.title}
              onChange={(event) =>
                setChallenge({ ...challenge, title: event.target.value })
              }
              placeholder="e.g. Java Variables Quiz"
            />
          </div>

          <div className="form-field">
            <label>Description</label>
            <textarea
              value={challenge.description}
              onChange={(event) =>
                setChallenge({ ...challenge, description: event.target.value })
              }
              placeholder="Describe the challenge..."
            />
          </div>

          <div className="form-field">
            <label>Hint</label>
            <textarea
              value={challenge.hint}
              onChange={(event) =>
                setChallenge({ ...challenge, hint: event.target.value })
              }
              placeholder="Enter a helpful hint for students..."
            />
          </div>

          <div className="form-field">
            <label>XP Reward</label>
            <input
              type="number"
              min="1"
              max="100"
              value={challenge.xp}
              onChange={(event) =>
                setChallenge({ ...challenge, xp: event.target.value })
              }
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="confirm-button">
              Add Challenge
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
   LEADERBOARD
========================================================= */

function LeaderboardPage({ username, xp }) {
  const students = [
    { rank: 1, name: "Java Master", xp: 1250 },
    { rank: 2, name: "Code Champion", xp: 1100 },
    { rank: 3, name: "Java Expert", xp: 950 },
    { rank: 4, name: username, xp: xp, currentUser: true },
  ];

  return (
    <main className="leaderboard-container">
      <div className="leaderboard-heading">
        <h1>Leaderboard</h1>
        <p>Students are ranked according to their XP.</p>
      </div>

      <div className="leaderboard-card">
        <div className="leaderboard-header-row">
          <span>Rank</span>
          <span>Student</span>
          <span>XP</span>
        </div>

        {students.map((student) => (
          <div
            className={
              "leaderboard-student-row " +
              (student.currentUser ? "current-user" : "")
            }
            key={student.rank + "-" + student.name}
          >
            <span className="rank-number">{student.rank}</span>

            <span className="student-name">
              {student.name}
              {student.currentUser && <small> You</small>}
            </span>

            <span className="student-xp">{student.xp} XP</span>
          </div>
        ))}
      </div>
    </main>
  );
}

/* =========================================================
   PROFILE
========================================================= */

function ProfilePanel({ username, xp, onSettings, onLogout }) {
  return (
    <div className="profile-panel">
      <div className="profile-panel-header">
        <div className="large-profile-icon">
          <span className="large-person-head">●</span>
          <span className="large-person-body">◢</span>
        </div>

        <div>
          <strong>{username}</strong>
          <span>{xp} XP</span>
        </div>
      </div>

      <button className="profile-gold-option" onClick={onSettings}>
        Settings
      </button>

      <button className="profile-gold-option" onClick={onLogout}>
        Log Out
      </button>
    </div>
  );
}

/* =========================================================
   SETTINGS
========================================================= */

function SettingsPanel({ onBack, onAccountSettings, onLogout }) {
  return (
    <main className="settings-container">
      <div className="settings-heading">
        <h1>Settings</h1>
        <button className="small-back-button" onClick={onBack}>
          ← Back
        </button>
      </div>

      <div className="settings-options">
        <button className="settings-gold-tab" onClick={onAccountSettings}>
          Account Settings
        </button>

        <button className="settings-gold-tab" onClick={onLogout}>
          Log Out
        </button>
      </div>
    </main>
  );
}

/* =========================================================
   ACCOUNT SETTINGS
========================================================= */

function AccountSettings({ onBack, onDisable, onDelete }) {
  return (
    <main className="account-settings-container">
      <div className="account-settings-heading">
        <button className="small-back-button" onClick={onBack}>
          ← Back
        </button>

        <h1>Account Settings</h1>
      </div>

      <div className="account-action-tabs">
        <button className="account-gold-tab" onClick={onDisable}>
          Disable Account
        </button>

        <button className="account-gold-tab delete-tab" onClick={onDelete}>
          Delete Account
        </button>
      </div>

      <div className="account-information">
        <section>
          <h2>Disable Account</h2>
          <p>
            Disabling your account will temporarily stop you from accessing
            your account. Your information will remain stored.
          </p>
          <p>
            Your XP, completed lessons and learning progress will also be
            saved so you can continue when you return.
          </p>
        </section>

        <section>
          <h2>Delete Account</h2>
          <p>
            Deleting your account is a permanent action. Your account
            information will be removed from the database.
          </p>
          <p>
            Your XP, learning progress, completed lessons and other account
            information will also be deleted and cannot be recovered.
          </p>
        </section>
      </div>
    </main>
  );
}

/* =========================================================
   CONFIRMATION
========================================================= */

function ConfirmationModal({ title, message, onCancel, onConfirm }) {
  return (
    <div className="modal-background">
      <div className="confirmation-modal">
        <div className="modal-gold-symbol">!</div>

        <h2>{title}</h2>
        <p>{message}</p>

        <div className="confirmation-buttons">
          <button className="cancel-button" onClick={onCancel}>
            Cancel
          </button>

          <button className="confirm-button" onClick={onConfirm}>
            Yes, Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;