/**
 * Domain model representing a student's primary Guardian contact.
 */
export class Guardian {
  constructor({ name = "", phone = "", relationship = "Parent / Guardian" } = {}) {
    this.name = (name || "").trim();
    this.phone = (phone || "").trim();
    this.relationship = relationship;
  }

  get hasName() {
    return this.name.length > 0;
  }

  get hasContact() {
    return this.phone.length > 0;
  }

  get displayName() {
    return this.hasName ? this.name : "Not provided";
  }

  get displayPhone() {
    return this.hasContact ? this.phone : "No contact number";
  }

  static fromApi(raw = {}) {
    return new Guardian({
      name: raw.guardian_name ?? raw.guardianName ?? raw.name ?? "",
      phone: raw.guardian_phone ?? raw.guardianContact ?? raw.phone ?? "",
      relationship: raw.guardian_relationship ?? raw.relationship ?? "Parent / Guardian",
    });
  }
}
