/**
 * Attendee Registration Form Creator
 * Run createAttendeeRegistrationForm() in Google Apps Script to generate the form.
 *
 * Steps:
 *  1. Go to https://script.google.com/
 *  2. Create a new project and paste this file's content
 *  3. Run createAttendeeRegistrationForm()
 *  4. After creation, open the form editor and set the theme color to Teal (#00897B)
 */

function createAttendeeRegistrationForm() {
  var form = FormApp.create('Event Attendee Registration Form');

  form.setTitle('Event Attendee Registration Form');
  form.setDescription(
    '⚠ PRIVACY NOTICE\n' +
    'All data provided in this form is used exclusively for flight booking and hotel ' +
    'accommodation arrangements. Your personal information will not be shared with third ' +
    'parties or used for any other purpose. By submitting this form, you consent to the ' +
    'use of your data as described above.\n\n' +
    'Fields marked with * are required.\n\n' +
    'IMPORTANT: Using the same email address for more than one attendee will cause issues ' +
    'with attendee registration, incorrect attendee data and TOV reporting.'
  );

  form.setConfirmationMessage(
    'Thank you for submitting your registration details. ' +
    'You will receive a confirmation email shortly.'
  );
  form.setAllowResponseEdits(true);
  form.setCollectEmail(false);

  // ── SECTION 1: Personal Information ────────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('Personal Information')
    .setHelpText('Enter your personal details as they appear on your official documents.');

  form.addTextItem()
    .setTitle('Email Address *')
    .setHelpText(
      'Enter your unique work email address. Using the same email ID for more than one ' +
      'attendee will cause issues with registration, incorrect attendee data and TOV reporting.'
    )
    .setRequired(true);

  form.addListItem()
    .setTitle('Salutation *')
    .setHelpText('Select your salutation')
    .setChoiceValues(['Dr.', 'Mr.', 'Mrs.', 'Ms.', 'Prof.'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Last Name *')
    .setHelpText('Enter your legal last name')
    .setRequired(true);

  form.addTextItem()
    .setTitle('First Name *')
    .setHelpText('Enter your legal first name')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Passport Number (For Speakers Only)')
    .setHelpText('Enter passport number for flight booking purposes (e.g., A1234567)');

  form.addTextItem()
    .setTitle('CC Email Address')
    .setHelpText('Optional: Enter an alternate email address when necessary');

  // ── SECTION 2: Country & Sponsorship ───────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('Country & Sponsorship Information');

  var countries = [
    'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Australia', 'Austria',
    'Belgium', 'Brazil', 'Canada', 'Chile', 'China', 'Colombia', 'Croatia',
    'Czech Republic', 'Denmark', 'Egypt', 'Finland', 'France', 'Germany',
    'Greece', 'Hungary', 'India', 'Indonesia', 'Ireland', 'Israel', 'Italy',
    'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Lebanon', 'Malaysia', 'Mexico',
    'Morocco', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Pakistan',
    'Peru', 'Philippines', 'Poland', 'Portugal', 'Romania', 'Russia',
    'Saudi Arabia', 'Singapore', 'South Africa', 'South Korea', 'Spain',
    'Sweden', 'Switzerland', 'Taiwan', 'Thailand', 'Turkey', 'Ukraine',
    'United Arab Emirates', 'United Kingdom', 'United States', 'Venezuela', 'Vietnam'
  ];

  form.addListItem()
    .setTitle('Sponsoring Country *')
    .setHelpText('Select the local MSD country sponsoring your attendance')
    .setChoiceValues(countries)
    .setRequired(true);

  form.addListItem()
    .setTitle('Work Country *')
    .setHelpText("Select your work country from the drop-down")
    .setChoiceValues(countries)
    .setRequired(true);

  // ── SECTION 3: Attendee Classification ─────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('Attendee Classification');

  form.addListItem()
    .setTitle('Attendee Type *')
    .setHelpText('Select the appropriate attendee type')
    .setChoiceValues(['Veterinarian', 'Employee', 'Non-HCP/Non-Employee'])
    .setRequired(true);

  form.addListItem()
    .setTitle('Contributor Type')
    .setHelpText(
      'Select the appropriate contributor type. ' +
      'If the attendee is receiving an honoraria payment from Merck, select Speaker.'
    )
    .setChoiceValues(['Speaker', 'Advisor', 'Faculty', 'Expert', 'Other']);

  form.addTextItem()
    .setTitle('Affiliated Product (Required for Veterinarians)')
    .setHelpText('Enter the affiliated product name (e.g., ADEMPAS)');

  form.addTextItem()
    .setTitle('Company / Institution (Required for Veterinarians)')
    .setHelpText('Enter the name of your company, institution or organization');

  form.addListItem()
    .setTitle('Profession (Required for Veterinarians)')
    .setHelpText("Select your profession")
    .setChoiceValues(['Veterinarian', 'Physician', 'Nurse', 'Pharmacist', 'Researcher', 'Other']);

  form.addListItem()
    .setTitle('Credentials (Only required for US Veterinarians)')
    .setHelpText("Select your professional credentials")
    .setChoiceValues(['MD', 'DO', 'PhD', 'PharmD', 'DVM', 'RN', 'NP', 'PA', 'Other']);

  // ── SECTION 4: Work Address ─────────────────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('Work Address');

  form.addTextItem()
    .setTitle('Work Street Address *')
    .setHelpText('Enter your work street address (e.g., Währinger Gürtel 18-20)')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Work Street Address 2')
    .setHelpText('Optional additional address line');

  form.addTextItem()
    .setTitle('Work Street Address 3')
    .setHelpText('Optional additional address line');

  form.addTextItem()
    .setTitle('Work City *')
    .setHelpText('Enter your work city (e.g., Vienna)')
    .setRequired(true);

  var statesProvinces = [
    // United States
    'AL - Alabama', 'AK - Alaska', 'AZ - Arizona', 'AR - Arkansas',
    'CA - California', 'CO - Colorado', 'CT - Connecticut', 'DE - Delaware',
    'FL - Florida', 'GA - Georgia', 'HI - Hawaii', 'ID - Idaho',
    'IL - Illinois', 'IN - Indiana', 'IA - Iowa', 'KS - Kansas',
    'KY - Kentucky', 'LA - Louisiana', 'ME - Maine', 'MD - Maryland',
    'MA - Massachusetts', 'MI - Michigan', 'MN - Minnesota', 'MS - Mississippi',
    'MO - Missouri', 'MT - Montana', 'NE - Nebraska', 'NV - Nevada',
    'NH - New Hampshire', 'NJ - New Jersey', 'NM - New Mexico', 'NY - New York',
    'NC - North Carolina', 'ND - North Dakota', 'OH - Ohio', 'OK - Oklahoma',
    'OR - Oregon', 'PA - Pennsylvania', 'RI - Rhode Island', 'SC - South Carolina',
    'SD - South Dakota', 'TN - Tennessee', 'TX - Texas', 'UT - Utah',
    'VT - Vermont', 'VA - Virginia', 'WA - Washington', 'WV - West Virginia',
    'WI - Wisconsin', 'WY - Wyoming',
    // Canada
    'AB - Alberta', 'BC - British Columbia', 'MB - Manitoba', 'NB - New Brunswick',
    'NL - Newfoundland and Labrador', 'NT - Northwest Territories', 'NS - Nova Scotia',
    'NU - Nunavut', 'ON - Ontario', 'PE - Prince Edward Island', 'QC - Quebec',
    'SK - Saskatchewan', 'YT - Yukon',
    // Brazil
    'AC - Acre', 'AL - Alagoas', 'AP - Amapá', 'AM - Amazonas', 'BA - Bahia',
    'CE - Ceará', 'DF - Distrito Federal', 'ES - Espírito Santo', 'GO - Goiás',
    'MA - Maranhão', 'MT - Mato Grosso', 'MS - Mato Grosso do Sul',
    'MG - Minas Gerais', 'PA - Pará', 'PB - Paraíba', 'PR - Paraná',
    'PE - Pernambuco', 'PI - Piauí', 'RJ - Rio de Janeiro',
    'RN - Rio Grande do Norte', 'RS - Rio Grande do Sul', 'RO - Rondônia',
    'RR - Roraima', 'SC - Santa Catarina', 'SP - São Paulo',
    'SE - Sergipe', 'TO - Tocantins'
  ];

  form.addListItem()
    .setTitle('Work State / Province (Required for US, Canada and Brazil)')
    .setHelpText('Select your work state or province')
    .setChoiceValues(statesProvinces);

  form.addTextItem()
    .setTitle('Work Zip / Postal Code *')
    .setHelpText('Enter your work zip or postal code')
    .setRequired(true);

  // ── SECTION 5: Contact Information ─────────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('Contact Information');

  form.addTextItem()
    .setTitle('Work Phone (with Country Code)')
    .setHelpText('Enter your work phone number with country code (e.g., +43 1 40400)');

  form.addTextItem()
    .setTitle('Mobile (with Country Code)')
    .setHelpText('Enter your mobile phone number with country code (e.g., +43 650 1234567)');

  // ── SECTION 6: Special Requirements ────────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('Health & Dietary Requirements');

  form.addParagraphTextItem()
    .setTitle('Health and Other Special Needs')
    .setHelpText('Enter any additional notes regarding health and other special needs');

  form.addListItem()
    .setTitle('Dietary Restrictions')
    .setHelpText('Select from the drop-down list')
    .setChoiceValues([
      'None',
      'Halal',
      'Kosher',
      'Vegetarian',
      'Vegan',
      'Gluten-Free',
      'Dairy-Free',
      'Nut Allergy',
      'Other'
    ]);

  form.addTextItem()
    .setTitle('Other Dietary Requirements / Food Allergy')
    .setHelpText('Enter any other dietary requirements as needed (e.g., Seafood allergy)');

  // ── SECTION 7: Hotel & Travel ───────────────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('Hotel & Travel Arrangements');

  form.addListItem()
    .setTitle('Hotel Required? *')
    .setHelpText('Select Yes if you require hotel accommodations')
    .setChoiceValues(['Yes', 'No'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Check In Date *')
    .setHelpText('Enter date in dd-MMM-YY format (e.g., 20-Apr-26)')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Check Out Date *')
    .setHelpText('Enter date in dd-MMM-YY format (e.g., 23-Apr-26)')
    .setRequired(true);

  form.addListItem()
    .setTitle('Room Type *')
    .setHelpText('Select whether you will have single occupancy or share a room')
    .setChoiceValues(['Single Occupancy', 'Shared Room'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Shared Room - Name the Guest(s) Sharing')
    .setHelpText("If sharing a room, enter your roommate's name");

  form.addListItem()
    .setTitle('Airport Transfer')
    .setHelpText('Select Yes if you require airport transfers')
    .setChoiceValues(['Yes', 'No']);

  // ── SECTION 8: Privacy Confirmation ────────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('Privacy & Data Use Confirmation')
    .setHelpText(
      'By submitting this form you confirm that:\n' +
      '• All data provided is accurate and up to date.\n' +
      '• You understand that your data will be used solely for flight booking and hotel ' +
      'accommodation purposes.\n' +
      '• Your personal information will not be shared with third parties or used for any ' +
      'other purpose.\n\n' +
      'For questions about data use, please contact your event coordinator.'
    );

  form.addCheckboxItem()
    .setTitle('Privacy Acknowledgement *')
    .setHelpText('You must check this box to submit the form.')
    .setChoiceValues([
      'I confirm that all information provided is accurate and I consent to my data being ' +
      'used for flight booking and hotel accommodation purposes only.'
    ])
    .setRequired(true);

  // ── OUTPUT URLs ─────────────────────────────────────────────────────────────

  Logger.log('=== FORM CREATED SUCCESSFULLY ===');
  Logger.log('Respondent URL : ' + form.getPublishedUrl());
  Logger.log('Editor URL     : ' + form.getEditUrl());
  Logger.log('');
  Logger.log('NEXT STEP: Open the Editor URL above, click the palette icon,');
  Logger.log('and set the theme header colour to Teal (#00897B).');

  return form;
}
