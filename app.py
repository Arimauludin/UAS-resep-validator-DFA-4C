from flask import Flask, render_template, request, jsonify
import re

app = Flask(__name__)

class DFAValidator:
    def __init__(self):
        # Pola Utama Regex Transisi DFA
        # Group 1: Dept Code (3-5 huruf kapital + 0-2 angka)
        # Group 2: Dosis (Angka)
        # Group 3: Satuan (MG|ML|TAB|CAP)
        # Group 4: Kode Obat (3-6 karakter alfanumerik)
        self.pattern = re.compile(r'^([A-Z]{3,5}\d{0,2})-([0-9]+)(MG|ML|TAB|CAP)-([A-Z0-9]{3,6})$')

    def validate_and_extract(self, code_input):
        clean_input = code_input.strip().upper() if code_input else ""
        match = self.pattern.match(clean_input)
        
        # Penelusuran State Simulation
        states_history = []
        states_history.append({"state": "q0", "label": "Start / Init", "status": "active"})
        
        parts = clean_input.split('-') if clean_input else []
        
        # Evaluasi Komponen 1: Departemen
        if len(parts) >= 1 and parts[0]:
            if re.match(r'^[A-Z]{3,5}\d{0,2}$', parts[0]):
                states_history.append({"state": "q1", "label": f"Dept Code: {parts[0]}", "status": "valid"})
            else:
                states_history.append({"state": "qE", "label": f"Dept Code Invalid: {parts[0]}", "status": "error"})
        
        # Evaluasi Komponen 2: Dosis dan Satuan
        if len(parts) >= 2 and parts[1]:
            dose_match = re.match(r'^([0-9]+)([A-Z]+)$', parts[1])
            if dose_match and dose_match.group(2) in ['MG', 'ML', 'TAB', 'CAP']:
                states_history.append({"state": "q2", "label": f"Dose Value: {dose_match.group(1)}", "status": "valid"})
                states_history.append({"state": "q3", "label": f"Unit: {dose_match.group(2)}", "status": "valid"})
            else:
                states_history.append({"state": "qE", "label": "Format Dosis/Satuan Error", "status": "error"})
                
        # Evaluasi Akhir & State Acceptance
        if len(parts) == 3 and match:
            states_history.append({"state": "q4", "label": f"Drug Code: {parts[2]}", "status": "valid"})
            states_history.append({"state": "q5 (ACCEPT)", "label": "String Accepted!", "status": "accept"})
            
            return {
                "is_valid": True,
                "dept": match.group(1),
                "dose": match.group(2),
                "unit": match.group(3),
                "drug": match.group(4),
                "states": states_history,
                "message": "Kode Resep Valid sesuai Aturan Otomata DFA!"
            }
        else:
            if len(parts) == 3 and not match and re.match(r'^[A-Z0-9]{3,6}$', parts[2]) is None:
                states_history.append({"state": "qE", "label": f"Drug Code Invalid: {parts[2]}", "status": "error"})
            
            states_history.append({"state": "qE (REJECT)", "label": "Invalid Syntax Transition", "status": "error"})
            return {
                "is_valid": False,
                "states": states_history,
                "message": "Kode Resep Tidak Valid! Periksa format penulisan."
            }

validator = DFAValidator()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/validate', methods=['POST'])
def validate():
    # Menghindari error jika payload JSON None
    data = request.get_json(silent=True) or {}
    recipe_code = data.get('code', '')
    result = validator.validate_and_extract(recipe_code)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True, port=5000)