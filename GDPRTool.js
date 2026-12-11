const VERSION = "1.2";
const DEFAULT_OAUTH_CLIENT_ID = '3f58b8d4-f9e5-4107-a51b-84f8cc913af3';
let oauthClientId = DEFAULT_OAUTH_CLIENT_ID;

const translations = {
    en: {
        'app.title': 'GDPR Request Tool '+VERSION,
        'search.title': 'Search Data Subject',
        'search.info.title': 'Information:',
        'search.info.text': 'Enter email, phone number, external contact ID, or any identifier to search for the data subject.',
        'search.input.label': 'Search Term',
        'search.input.placeholder': 'email@example.com, +39123456789, externalId...',
        'search.button': 'Search Subject',
        'subjects.title': 'Found Subjects',
        'request.title': 'Create GDPR Request',
        'request.warning.title': 'Warning:',
        'request.warning.text': 'DELETE operations are irreversible. Ensure you have verified the subject identity before proceeding.',
        'request.subject.label': 'Selected Subject',
        'request.type.label': 'Request Type',
        'request.type.access': 'Access - Right to Access (Art. 15)',
        'request.type.export': 'Export - Full Data Export',
        'request.type.update': 'Update - Right to Rectification (Art. 16)',
        'request.type.delete': 'Delete - Right to Erasure (Art. 17)',
        'request.update.type.label': 'Update Type',
        'request.update.existing.label': 'Existing Value',
        'request.update.new.label': 'New Value',
        'request.button': 'Create Request',
        'history.title': 'Recent Requests',
        'history.table.id': 'Request ID',
        'history.table.type': 'Type',
        'history.table.subject': 'Subject',
        'history.table.status': 'Status',
        'history.table.created': 'Created',
        'history.table.actions': 'Actions',
        'history.empty': 'No requests yet. Search for a subject and create a request.',
        'alert.error': 'Error',
        'alert.info': 'Info',
        'alert.success': 'Success',
        'alert.search.notfound': 'No subjects found for the search term.',
        'alert.search.error': 'Error searching subjects. Please try again.',
        'alert.request.created': 'GDPR request created successfully.',
        'alert.request.error': 'Error creating request. Please try again.',
        'alert.request.update.required': 'Existing value and new value are required for an update request.',
        'alert.confirm.delete': 'Are you sure you want to create a GDPR DELETE request? This operation is irreversible and will permanently erase the subject\'s data.',
        'alert.status.updated': 'Request status updated.',
        'auth.required': 'Authentication with Genesys Cloud is required.',
        'auth.button': 'Sign in with Genesys Cloud',
        'auth.popup.blocked': 'Popup blocked by browser. Click the button below to sign in.',
        'button.select': 'Select',
        'button.refresh': 'Refresh Status',
        'status.pending': 'Pending',
        'status.completed': 'Completed',
        'status.failed': 'Failed',
          'search.type.label': 'Search Type',
          'search.type.phone': 'Phone',
          'search.type.email': 'Email',
          'search.type.name': 'Name',
          'search.type.address': 'Address',
          'search.type.twitter': 'Twitter',
          'search.type.instagram': 'Instagram',
          'search.type.facebook': 'Facebook',
          'search.type.applemessages': 'Apple Messages',
          'search.type.externalid': 'External ID',

          'lookup.title': 'Lookup GDPR Request by ID',
          'lookup.id.label': 'Request ID',
          'lookup.id.placeholder': 'b7d4c9c4-...',
          'lookup.button': 'Get Request',

          'history.load': 'Load GDPR Requests',
          'history.filter.type.all': 'All types',
          'history.filter.type.export': 'Export / Access',
          'history.filter.type.update': 'Update / Rectification',
          'history.filter.type.delete': 'Delete / Erasure',
          'history.filter.status.all': 'All status',
          'history.filter.status.pending': 'Pending',
          'history.filter.status.completed': 'Completed',
          'history.filter.status.failed': 'Failed',
          'history.page.prev': 'Prev',
          'history.page.next': 'Next',

          'detail.title': 'Request Details',
          'detail.id.label': 'Request ID',
          'detail.type.label': 'Type',
          'detail.searchTerm.label': 'Search Term',
          'detail.status.label': 'Status',
          'detail.submitted.label': 'Submitted',
          'detail.completed.label': 'Completed',
          'detail.rawjson.label': 'Raw JSON'
    },
    it: {
        'app.title': 'Strumento Richieste GDPR '+VERSION,
        'search.title': 'Cerca Soggetto Dati',
        'search.info.title': 'Informazione:',
        'search.info.text': 'Inserisci email, numero di telefono, ID contatto esterno o qualsiasi identificatore per cercare il soggetto dei dati.',
        'search.input.label': 'Termine di Ricerca',
        'search.input.placeholder': 'email@esempio.it, +39123456789, externalId...',
        'search.button': 'Cerca Soggetto',
        'subjects.title': 'Soggetti Trovati',
        'request.title': 'Crea Richiesta GDPR',
        'request.warning.title': 'Attenzione:',
        'request.warning.text': 'Le operazioni DELETE sono irreversibili. Assicurati di aver verificato l\'identità del soggetto prima di procedere.',
        'request.subject.label': 'Soggetto Selezionato',
        'request.type.label': 'Tipo di Richiesta',
        'request.type.access': 'Accesso - Diritto di Accesso (Art. 15)',
        'request.type.export': 'Esportazione - Esportazione Dati Completa',
        'request.type.update': 'Aggiornamento - Diritto di Rettifica (Art. 16)',
        'request.type.delete': 'Cancellazione - Diritto alla Cancellazione (Art. 17)',
        'request.update.type.label': 'Tipo di Aggiornamento',
        'request.update.existing.label': 'Valore Esistente',
        'request.update.new.label': 'Nuovo Valore',
        'request.button': 'Crea Richiesta',
        'history.title': 'Richieste Recenti',
        'history.table.id': 'ID Richiesta',
        'history.table.type': 'Tipo',
        'history.table.subject': 'Soggetto',
        'history.table.status': 'Stato',
        'history.table.created': 'Creata',
        'history.table.actions': 'Azioni',
        'history.empty': 'Nessuna richiesta ancora. Cerca un soggetto e crea una richiesta.',
        'alert.error': 'Errore',
        'alert.info': 'Info',
        'alert.success': 'Successo',
        'alert.search.notfound': 'Nessun soggetto trovato per il termine di ricerca.',
        'alert.search.error': 'Errore nella ricerca dei soggetti. Riprova.',
        'alert.request.created': 'Richiesta GDPR creata con successo.',
        'alert.request.error': 'Errore nella creazione della richiesta. Riprova.',
        'alert.request.update.required': 'Valore esistente e nuovo valore sono obbligatori per una richiesta di rettifica.',
        'alert.confirm.delete': 'Sei sicuro di voler creare una richiesta GDPR DELETE? Questa operazione è irreversibile ed eliminerà permanentemente i dati del soggetto.',
        'alert.status.updated': 'Stato della richiesta aggiornato.',
        'auth.required': 'È necessaria l\'autenticazione con Genesys Cloud.',
        'auth.button': 'Accedi con Genesys Cloud',
        'auth.popup.blocked': 'Popup bloccato dal browser. Clicca il pulsante qui sotto per accedere.',
        'button.select': 'Seleziona',
        'button.refresh': 'Aggiorna Stato',
        'status.pending': 'In Attesa',
        'status.completed': 'Completata',
        'status.failed': 'Fallita',
        'search.type.label': 'Tipo di ricerca',
      'search.type.phone': 'Telefono',
      'search.type.email': 'Email',
      'search.type.name': 'Nome',
      'search.type.address': 'Indirizzo',
      'search.type.twitter': 'Twitter',
      'search.type.instagram': 'Instagram',
      'search.type.facebook': 'Facebook',
      'search.type.applemessages': 'Apple Messages',
      'search.type.externalid': 'ID esterno',

      'lookup.title': 'Cerca richiesta GDPR per ID',
      'lookup.id.label': 'ID richiesta',
      'lookup.id.placeholder': 'b7d4c9c4-...',
      'lookup.button': 'Recupera richiesta',

      'history.load': 'Carica richieste GDPR',
      'history.filter.type.all': 'Tutti i tipi',
      'history.filter.type.export': 'Export / Accesso',
      'history.filter.type.update': 'Aggiornamento / Rettifica',
      'history.filter.type.delete': 'Cancellazione / Rimozione',
      'history.filter.status.all': 'Tutti gli stati',
      'history.filter.status.pending': 'In attesa',
      'history.filter.status.completed': 'Completate',
      'history.filter.status.failed': 'Fallite',
      'history.page.prev': 'Prec',
      'history.page.next': 'Succ',

      'detail.title': 'Dettaglio richiesta',
      'detail.id.label': 'ID richiesta',
      'detail.type.label': 'Tipo',
      'detail.searchTerm.label': 'Termine di ricerca',
      'detail.status.label': 'Stato',
      'detail.submitted.label': 'Inviata',
      'detail.completed.label': 'Completata',
      'detail.rawjson.label': 'JSON grezzo'
    }
};

let currentLang = 'en';
let clientApp;
let accessToken;
let gcEnvironment = 'mypurecloud.ie';
let selectedSubjectId = null;
let requestName = '';
let requestType = '';
let replacementTerms = [];
let requests = [];
let subjectsById = {};
window._gdprLastSearch = null;
let currentPage = 1;
let totalPages = 1;
let pageSize = 25;
let currentTypeFilter = 'ALL';      // ALL, GDPR_EXPORT, GDPR_UPDATE, GDPR_DELETE
let currentStatusFilter = 'ALL';    // ALL, PENDING, COMPLETED, FAILED

function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}


function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
}

function t(key) {
    return translations[currentLang][key] || key;
}

function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.setAttribute('tabindex', '-1');
    alertDiv.setAttribute('role', 'alert');

    const icons = {
        info: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>',
        success: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>',
        warning: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
        error: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></svg>'
    };

    alertDiv.innerHTML = `${icons[type] || ''}<div>${escapeHtml(message)}</div>`;
    const container = document.getElementById('alertContainer');
    container.appendChild(alertDiv);

    // porta in vista e mette il focus sull'alert
    alertDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    alertDiv.focus();

    showGcToast(message, type);

    setTimeout(() => alertDiv.remove(), 5000);
}


async function apiCall(endpoint, options = {}) {
    if (!accessToken) {
        throw new Error('No access token available');
    }
    const url = `https://api.${gcEnvironment}${endpoint}`;
    const response = await fetch(url, {
        method: options.method || 'GET',
        cache: 'no-store',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
            ...(options.headers || {})
        },
        body: options.body
    });

    if (!response.ok) {
        if (response.status === 401) {
            clearStoredToken();
            accessToken = null;
        }
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        console.error('GDPR API error', response.status, errorBody);
        throw new Error(errorBody.message || `The requested operation failed with status ${response.status}`);
    }
    return response.json();
}


async function searchSubject() {
    const searchValue = document.getElementById('searchTerm').value.trim();
    const searchType = document.getElementById('searchType').value;
    if (!searchValue || !searchType) {
        showAlert(t('alert.search.error'), 'error');
        return;
    }

    try {
        document.getElementById('searchBtn').disabled = true;

        const endpoint = `/api/v2/gdpr/subjects?searchType=${encodeURIComponent(searchType)}&searchValue=${encodeURIComponent(searchValue)}`;
        const data = await apiCall(endpoint); // data = { entities: [...], pageSize, ... }

        const results = data && Array.isArray(data.entities) ? data.entities : [];

        if (!results.length) {
            showAlert(t('alert.search.notfound'), 'warning');
            document.getElementById('subjectsCard').classList.add('hidden');
            return;
        }

        window._gdprLastSearch = { searchType, searchValue };
        displaySubjects(results);
    } catch (error) {
        console.error('Search error:', error);
        showAlert(`${t('alert.error')}: ${error.message}`, 'error');
    } finally {
        document.getElementById('searchBtn').disabled = false;
    }
}


function getSubjectLabel(subject, fallbackId = '') {
    return (
        subject.name ||
        (subject.emailAddresses && subject.emailAddresses[0]) ||
        (subject.phoneNumbers && subject.phoneNumbers[0]) ||
        subject.externalContactId ||
        fallbackId
    );
}

function displaySubjects(subjects) {
    const container = document.getElementById('subjectsList');
    subjectsById = {};

    container.innerHTML = subjects.map((subject, index) => {
        const subjectId =
            subject.userId ||
            subject.externalContactId ||
            (subject.dialerContactId && subject.dialerContactId.id) ||
            `idx-${index}`;

        subjectsById[subjectId] = subject;

        const label = getSubjectLabel(subject, subjectId);
        const detail =
            (subject.emailAddresses && subject.emailAddresses.join(', ')) ||
            (subject.phoneNumbers && subject.phoneNumbers.join(', ')) ||
            subject.externalContactId ||
            subjectId;

        return `
        <div style="padding: 12px; border: 1px solid var(--gc-border-light); border-radius: var(--gc-radius-sm); margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <div style="font-weight: 500;">${escapeHtml(label)}</div>
                <div style="font-size: 12px; color: var(--gc-text-muted);">${escapeHtml(detail)}</div>
            </div>
            <button class="btn btn-secondary btn-sm" data-subject-id="${escapeHtml(subjectId)}" onclick="selectSubject(this.dataset.subjectId)">${escapeHtml(t('button.select'))}</button>
        </div>`;
    }).join('');

    document.getElementById('subjectsCard').classList.remove('hidden');
}


function selectSubject(id) {
    const subject = subjectsById[id];
    if (!subject) {
        showAlert(t('alert.search.error'), 'error');
        return;
    }
    selectedSubjectId = id;
    document.getElementById('selectedSubject').value = getSubjectLabel(subject, id);
    document.getElementById('requestCard').classList.remove('hidden');
    document.getElementById('requestCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function collectSubjectFromForm() {
    if (!selectedSubjectId || !subjectsById[selectedSubjectId]) {
        throw new Error('No subject selected');
    }
    return subjectsById[selectedSubjectId];
}


function mapRequestType(uiValue) {
    switch (uiValue) {
        case 'ACCESS':
        case 'EXPORT':
            return 'GDPR_EXPORT';
        case 'UPDATE':
            return 'GDPR_UPDATE';
        case 'DELETE':
            return 'GDPR_DELETE';
        default:
            throw new Error('Unsupported request type: ' + uiValue);
    }
}

function normalizeGdprSubject(rawSubject = {}) {
    const subject = { ...rawSubject };

    const hasUserId = !!subject.userId;
    const hasExternalContactId = !!subject.externalContactId;
    const hasDialerContactId = subject.dialerContactId && subject.dialerContactId.id;
    const hasJourneyCustomer = subject.journeyCustomer && subject.journeyCustomer.id;
    const hasSocialHandle = subject.socialHandle && subject.socialHandle.value;

    const hasAnyId =
        hasUserId ||
        hasExternalContactId ||
        hasDialerContactId ||
        hasJourneyCustomer ||
        hasSocialHandle;

    if (hasAnyId) {
        // Se hai almeno un ID, tieni SOLO i campi ID
        const cleaned = {};

        if (hasUserId) {
            cleaned.userId = subject.userId;
        }
        if (hasExternalContactId) {
            cleaned.externalContactId = subject.externalContactId;
        }
        if (hasDialerContactId) {
            cleaned.dialerContactId = {
                id: subject.dialerContactId.id,
                contactListId: subject.dialerContactId.contactListId
            };
        }
        if (hasJourneyCustomer) {
            cleaned.journeyCustomer = {
                type: subject.journeyCustomer.type,
                id: subject.journeyCustomer.id
            };
        }
        if (hasSocialHandle) {
            cleaned.socialHandle = {
                type: subject.socialHandle.type,
                value: subject.socialHandle.value
            };
        }

        return cleaned;
    } else {
        // Nessun ID: tieni solo i “non-ID”
        const cleaned = {};

        if (Array.isArray(subject.phoneNumbers) && subject.phoneNumbers.length > 0) {
            cleaned.phoneNumbers = subject.phoneNumbers;
        }
        if (Array.isArray(subject.emailAddresses) && subject.emailAddresses.length > 0) {
            cleaned.emailAddresses = subject.emailAddresses;
        }
        if (Array.isArray(subject.addresses) && subject.addresses.length > 0) {
            cleaned.addresses = subject.addresses;
        }
        if (subject.externalId) {
            cleaned.externalId = subject.externalId;
        }
        if (subject.name) {
            cleaned.name = subject.name;
        }

        return cleaned;
    }
}

async function createRequest() {
    const createBtn = document.getElementById('createRequestBtn');
    try {
        console.log('CreateRequest clicked');

        const uiValue = document.getElementById('requestType').value;
        if (!uiValue) {
            throw new Error('Request type not selected');
        }

        const mappedType = mapRequestType(uiValue); // GDPR_EXPORT / GDPR_UPDATE / GDPR_DELETE

        if (mappedType === 'GDPR_DELETE') {
            if (!window.confirm(t('alert.confirm.delete'))) {
                return;
            }
        }

        const rawSubject = collectSubjectFromForm(); // può lanciare "No subject selected"

        const subjectLabel = document.getElementById('selectedSubject').value || '';
        const body = {
            name: `GDPR ${mappedType} for ${subjectLabel}`,
            requestType: mappedType,
            subject: normalizeGdprSubject(rawSubject)
        };

        // SOLO per GDPR_UPDATE aggiungi replacementTerms
        if (mappedType === 'GDPR_UPDATE') {
            const updateType = document.getElementById('updateType').value;
            const existingValue = document.getElementById('existingValue').value.trim();
            const newValue = document.getElementById('newValue').value.trim();
            if (!existingValue || !newValue) {
                throw new Error(t('alert.request.update.required'));
            }
            replacementTerms = [{
                type: updateType,
                existingValue,
                updatedValue: newValue
            }];
            body.replacementTerms = replacementTerms;
        }

        if (createBtn) createBtn.disabled = true;
        console.log('About to POST /gdpr/requests with body:', body);

        const result = await apiCall('/api/v2/gdpr/requests', {
            method: 'POST',
            body: JSON.stringify(body)
        });

        console.log('GDPR request result:', result);
        showAlert(t('alert.request.created'), 'success');
        await loadAllRequests(1);
    } catch (e) {
        console.error('Create GDPR request error', e);
        showAlert(t('alert.error') + ': ' + e.message, 'error');
    } finally {
        if (createBtn) createBtn.disabled = false;
    }
}



async function refreshStatus(requestId) {
    try {
        const result = await apiCall(`/api/v2/gdpr/requests/${requestId}`);
        const index = requests.findIndex(r => r.id === requestId);
        if (index !== -1) {
            requests[index].status = result.status;
            updateRequestsTable();
            showAlert(t('alert.status.updated'), 'success');
        }
    } catch (error) {
        console.error('Status refresh error:', error);
        showAlert(`${t('alert.error')}: ${error.message}`, 'error');
    }
}

function mapRequestTypeLabel(requestType) {
    switch (requestType) {
        case 'GDPR_EXPORT': return 'Export / Access (GDPR_EXPORT)';
        case 'GDPR_UPDATE': return 'Update / Rectification (GDPR_UPDATE)';
        case 'GDPR_DELETE': return 'Delete / Erasure (GDPR_DELETE)';
        default: return requestType || '';
    }
}

function formatDateTime(value) {
    if (!value) return '';
    try {
        const d = new Date(value);
        return d.toLocaleString(currentLang === 'it' ? 'it-IT' : 'en-US');
    } catch {
        return value;
    }
}

async function viewRequestDetails(requestId) {
    try {
        const result = await apiCall(`/api/v2/gdpr/requests/${requestId}`);

        document.getElementById('detail-id').textContent = result.id || '';
        document.getElementById('detail-type').textContent = mapRequestTypeLabel(result.requestType);
        document.getElementById('detail-searchTerm').textContent = result.searchTerm || '';
        document.getElementById('detail-status').textContent = result.status || '';
        document.getElementById('detail-submitted').textContent = formatDateTime(result.dateSubmitted || result.createdDate);
        document.getElementById('detail-completed').textContent = formatDateTime(result.dateCompleted);

        const pretty = JSON.stringify(result, null, 2);
        document.getElementById('requestDetailContent').textContent = pretty;

        const card = document.getElementById('requestDetailCard');
        card.classList.remove('hidden');
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
        console.error('Request detail error:', error);
        showAlert(`${t('alert.error')}: ${error.message}`, 'error');
    }
}


function updateRequestsTable() {
    const tbody = document.getElementById('requestsTable');
    if (requests.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--gc-text-muted);">${escapeHtml(t('history.empty'))}</td></tr>`;
        return;
    }
    tbody.innerHTML = requests.map(req => {
        const safeId = escapeHtml(req.id || '');
        const statusLower = String(req.status || 'PENDING').toLowerCase();
        const statusKey = 'status.' + statusLower;
        const createdText = req.createdDate ? formatDateTime(req.createdDate) : '';
        return `
        <tr>
            <td><code style="font-size: 11px;">${escapeHtml((req.id || '').substring(0, 8))}...</code></td>
            <td>${escapeHtml(req.type || '')}</td>
            <td>${escapeHtml(req.subject || '')}</td>
            <td><span class="badge badge-${escapeHtml(statusLower)}">${escapeHtml(t(statusKey))}</span></td>
            <td>${escapeHtml(createdText)}</td>
            <td>
                <button class="btn btn-secondary btn-icon" onclick="refreshStatus('${safeId}')" title="${escapeHtml(t('button.refresh'))}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/></svg>
                </button>
                <button class="btn btn-secondary btn-icon" onclick="viewRequestDetails('${safeId}')" title="View details">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M12 13v4"/>
                    </svg>
                </button>
            </td>
        </tr>`;
    }).join('');
}

function getTokenStorageKey() {
    return `gc_gdpr_token_${gcEnvironment}`;
}

function getStoredToken() {
    try {
        const raw = sessionStorage.getItem(getTokenStorageKey());
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.token && (!parsed.expiresAt || parsed.expiresAt > Date.now() + 60000)) {
            return parsed.token;
        }
        sessionStorage.removeItem(getTokenStorageKey());
    } catch (e) {}
    return null;
}

function storeToken(token, expiresInSeconds) {
    try {
        const ttlMs = (Number(expiresInSeconds) || 3600) * 1000;
        sessionStorage.setItem(getTokenStorageKey(), JSON.stringify({
            token,
            expiresAt: Date.now() + ttlMs
        }));
    } catch (e) {}
}

function clearStoredToken() {
    try {
        sessionStorage.removeItem(getTokenStorageKey());
    } catch (e) {}
}

function getPkceStorageKey() {
    return `gc_gdpr_pkce_${gcEnvironment}`;
}

function base64UrlEncode(bytes) {
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
}

function generateRandomBase64Url(byteLength = 32) {
    const bytes = new Uint8Array(byteLength);
    window.crypto.getRandomValues(bytes);
    return base64UrlEncode(bytes);
}

async function generateCodeChallenge(codeVerifier) {
    const data = new TextEncoder().encode(codeVerifier);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return base64UrlEncode(new Uint8Array(digest));
}

async function buildAuthUrl() {
    const redirectUri = `${window.location.origin}${window.location.pathname}`;
    const codeVerifier = generateRandomBase64Url(64);
    const state = generateRandomBase64Url(24);
    const codeChallenge = await generateCodeChallenge(codeVerifier);

    sessionStorage.setItem(getPkceStorageKey(), JSON.stringify({
        codeVerifier,
        state
    }));

    const authUrl = new URL(`https://login.${gcEnvironment}/oauth/authorize`);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('client_id', oauthClientId);
    authUrl.searchParams.set('redirect_uri', redirectUri);
    authUrl.searchParams.set('code_challenge', codeChallenge);
    authUrl.searchParams.set('code_challenge_method', 'S256');
    authUrl.searchParams.set('state', state);
    return authUrl;
}

async function exchangeCodeForToken(code, returnedState) {
    const rawPkce = sessionStorage.getItem(getPkceStorageKey());
    sessionStorage.removeItem(getPkceStorageKey());

    if (!rawPkce) {
        throw new Error('Missing PKCE session state. Please retry login.');
    }

    const { codeVerifier, state } = JSON.parse(rawPkce);
    if (!codeVerifier || (state && returnedState && state !== returnedState)) {
        throw new Error('Invalid OAuth state parameter.');
    }

    const redirectUri = `${window.location.origin}${window.location.pathname}`;
    const body = new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
        client_id: oauthClientId,
        code_verifier: codeVerifier
    });

    const response = await fetch(`https://login.${gcEnvironment}/oauth/token`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: body.toString()
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.access_token) {
        throw new Error(data.error_description || data.error || `Token exchange failed (${response.status})`);
    }

    accessToken = data.access_token;
    storeToken(data.access_token, data.expires_in);
    return data.access_token;
}

let oauthMessageListenerAttached = false;

function showIframeAuthPrompt(authUrl, popupBlocked = false) {
    const overlay = document.getElementById('loadingOverlay');
    overlay.classList.remove('hidden');
    overlay.innerHTML = `
        <div class="card" style="max-width: 420px; text-align: center; margin: 16px;">
            <div style="font-size: 16px; font-weight: 600; margin-bottom: 10px;">${escapeHtml(t('app.title'))}</div>
            <div style="color: var(--gc-text-secondary); margin-bottom: 16px;">
                ${escapeHtml(popupBlocked ? t('auth.popup.blocked') : t('auth.required'))}
            </div>
            <button id="oauthSignInBtn" class="btn btn-primary">${escapeHtml(t('auth.button'))}</button>
        </div>
    `;
    document.getElementById('oauthSignInBtn').addEventListener('click', () => {
        startPopupAuth(authUrl);
    });
}

function startPopupAuth(authUrl) {
    if (!oauthMessageListenerAttached) {
        oauthMessageListenerAttached = true;
        window.addEventListener('message', async (event) => {
            if (event.origin !== window.location.origin) return;
            const data = event.data;
            if (!data || data.type !== 'GC_OAUTH_RESULT') return;

            if (data.error) {
                showInitError(data.errorDescription || data.error);
                return;
            }
            if (data.code) {
                try {
                    await exchangeCodeForToken(data.code, data.state);
                    await finishAppBootstrap();
                } catch (err) {
                    showInitError(err.message);
                }
            }
        });
    }

    const popup = window.open(
        authUrl.toString(),
        'gc_gdpr_oauth',
        'width=520,height=680,menubar=no,toolbar=no,location=yes,status=no'
    );

    if (!popup || popup.closed) {
        showIframeAuthPrompt(authUrl, true);
    }
}

function showInitError(message) {
    const overlay = document.getElementById('loadingOverlay');
    overlay.classList.remove('hidden');
    overlay.innerHTML = `
        <div style="text-align: center; padding: 16px;">
            <div style="color: var(--gc-error); font-size: 18px; font-weight: 600; margin-bottom: 12px;">${escapeHtml(t('alert.error'))}</div>
            <div style="color: var(--gc-text-secondary);">Failed to initialize app: ${escapeHtml(message)}</div>
            <div style="margin-top: 16px; font-size: 12px; color: var(--gc-text-muted);">Please ensure the app has a valid OAuth PKCE client configured.</div>
        </div>
    `;
}

async function finishAppBootstrap() {
    clientApp = new window.purecloud.apps.ClientApp({
        pcEnvironment: gcEnvironment
    });

    await new Promise((resolve) => {
        if (clientApp._initializing) {
            clientApp.lifecycle.addLifecycleListener('bootstrap', () => resolve());
        } else {
            resolve();
        }
    });

    if (!accessToken) {
        throw new Error('Access token not available after PKCE authorization.');
    }

    document.getElementById('loadingOverlay').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');

    console.log('App initialized', { env: gcEnvironment, lang: currentLang });
}

async function initializeApp() {
    try {
        const url = new URL(window.location.href);
        const urlParams = url.searchParams;

        const codeFromQuery = urlParams.get('code');
        const stateFromQuery = urlParams.get('state');
        const errorFromQuery = urlParams.get('error');
        const errorDescFromQuery = urlParams.get('error_description');

        // If running inside the OAuth popup, pass authorization code back to opener and close
        if (window.opener && !window.opener.closed && (codeFromQuery || errorFromQuery)) {
            window.opener.postMessage({
                type: 'GC_OAUTH_RESULT',
                code: codeFromQuery,
                state: stateFromQuery,
                error: errorFromQuery,
                errorDescription: errorDescFromQuery
            }, window.location.origin);
            window.close();
            return;
        }

        const envParam = urlParams.get('pcEnvironment') || urlParams.get('environment');
        if (envParam) {
            gcEnvironment = envParam.replace(/^https?:\/\//i, '').replace(/^(apps|login|api)\./i, '').trim() || 'mypurecloud.ie';
        }
        const clientIdParam = urlParams.get('clientId');
        if (clientIdParam) {
            oauthClientId = clientIdParam.trim();
        }

        const langParam = urlParams.get('gcLangTag') || urlParams.get('language');
        if (langParam) {
            currentLang = langParam.toLowerCase().startsWith('it') ? 'it' : 'en';
        } else {
            const browserLang = navigator.language || navigator.userLanguage;
            currentLang = browserLang.toLowerCase().startsWith('it') ? 'it' : 'en';
        }
        setLanguage(currentLang);

        if (errorFromQuery) {
            throw new Error(errorDescFromQuery || errorFromQuery);
        }

        if (codeFromQuery) {
            url.searchParams.delete('code');
            url.searchParams.delete('state');
            window.history.replaceState(null, document.title, url.toString());
            await exchangeCodeForToken(codeFromQuery, stateFromQuery);
        } else if (!accessToken) {
            accessToken = getStoredToken();
        }

        if (!accessToken) {
            const authUrl = await buildAuthUrl();
            if (window.self !== window.top) {
                // Inside Genesys Cloud iframe: login.mypurecloud.* blocks framing (frame-ancestors 'none'),
                // so we authenticate via popup instead of redirecting the iframe.
                showIframeAuthPrompt(authUrl, false);
                startPopupAuth(authUrl);
                return;
            }
            window.location.href = authUrl.toString();
            return;
        }

        await finishAppBootstrap();
    } catch (error) {
        console.error('Initialization error:', error);
        showInitError(error.message);
    }
}

if (window.purecloud && window.purecloud.apps && window.purecloud.apps.ClientApp) {
    initializeApp();
} else {
    window.addEventListener('load', initializeApp);
}

async function loadAllRequests(page = 1) {
    try {
        currentPage = page;
        const endpoint = `/api/v2/gdpr/requests?pageSize=${pageSize}&pageNumber=${currentPage}`;
        const data = await apiCall(endpoint);

        const entities = Array.isArray(data.entities) ? data.entities : [];

        // salva page info
        totalPages = data.pageCount || 1;
        const displayedPage = data.pageNumber || currentPage;
        document.getElementById('requestsPageLabel').textContent =
            `Page ${displayedPage} of ${totalPages}`;

        const prevBtn = document.getElementById('prevPageBtn');
        const nextBtn = document.getElementById('nextPageBtn');
        if (prevBtn) prevBtn.disabled = currentPage <= 1;
        if (nextBtn) nextBtn.disabled = currentPage >= totalPages;

        // mappa risultati grezzi
        const allRequests = entities.map(req => ({
            id: req.id,
            type: req.requestType,
            subject: (req.subject && (
                req.subject.name ||
                (req.subject.emailAddresses && req.subject.emailAddresses[0]) ||
                (req.subject.phoneNumbers && req.subject.phoneNumbers[0]) ||
                req.subject.externalContactId ||
                req.subject.userId ||
                ''
            )) || '',
            status: req.status || 'PENDING',
            createdDate: req.createdDate || req.dateSubmitted
        }));

        // applica filtri tipo + status
        const typeFilter = currentTypeFilter;
        const statusFilter = currentStatusFilter;

        requests = allRequests.filter(r => {
            const matchesType = (typeFilter === 'ALL') || (r.type === typeFilter);
            const matchesStatus = (statusFilter === 'ALL') || (r.status === statusFilter);
            return matchesType && matchesStatus;
        });

        updateRequestsTable();

    } catch (error) {
        console.error('Load requests error:', error);
        showAlert(`${t('alert.error')}: ${error.message}`, 'error');
    }
}



async function lookupRequestById() {
    const id = document.getElementById('lookupRequestId').value.trim();
    if (!id) {
        showAlert(t('alert.error') + ': Request ID required', 'error');
        return;
    }
    try {
        await viewRequestDetails(id); // riusa la funzione che hai già
    } catch (e) {
        // viewRequestDetails già mostra l’alert in caso di errore
        console.error('Lookup by ID error', e);
    }
}


function onRequestTypeChange() {
    const uiValue = document.getElementById('requestType').value;

    const updateFields = document.getElementById('updateFields');
    if (uiValue === 'UPDATE') {
        updateFields.classList.remove('hidden');
    } else {
        updateFields.classList.add('hidden');
    }
}

function onRequestTypeFilterChange() {
    const select = document.getElementById('requestTypeFilter');
    currentTypeFilter = select.value || 'ALL';

    // ricarica la pagina corrente con il nuovo filtro
    loadAllRequests(currentPage);
}

function prevRequestsPage() {
    if (currentPage > 1) {
        loadAllRequests(currentPage - 1);
    }
}

function nextRequestsPage() {
    if (currentPage < totalPages) {
        loadAllRequests(currentPage + 1);
    }
}

function onRequestStatusFilterChange() {
    const select = document.getElementById('requestStatusFilter');
    currentStatusFilter = select.value || 'ALL';
    loadAllRequests(currentPage);
}

function showGcToast(message, type = 'info') {
    if (!clientApp || !clientApp.alerting || typeof clientApp.alerting.showToastPopup !== 'function') {
        console.warn('ClientApp alerting API not available');
        return;
    }

    const toastType = ['info', 'success', 'warning', 'error'].includes(type) ? type : 'info';

    clientApp.alerting.showToastPopup({
        type: toastType,          // livello toast: 'info' | 'success' | 'warning' | 'error'
        timeout: 7,
        showCloseButton: true,
        title: {
            type: toastType,
            markdownMessage: false,
            message: toastType === 'error'
                ? t('alert.error')   // o 'Error'
                : t('alert.info') || 'Info'
        },
        message: {
            type: toastType,
            markdownMessage: false,
            message: message
        }
    });
}



function toggleCard(cardId) {
    const body = document.querySelector(`#${cardId} .card-body`);
    const icon = document.querySelector(`#${cardId} .collapse-icon`);
    if (!body) return;

    const isHidden = body.classList.toggle('hidden');
    if (icon) {
        icon.textContent = isHidden ? '+' : '−';
    }
}