// src/app/services/account.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BankAccount } from '../models/account.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private apiUrl = 'http://localhost:3000/accounts';

  constructor(private http: HttpClient) { }

  /**
   * Fetches all bank accounts from the JSON server. (READ ALL)
   * @returns An Observable of an array of BankAccount objects.
   */
  getAccounts(): Observable<BankAccount[]> {
    return this.http.get<BankAccount[]>(this.apiUrl);
  }

  /**
   * Fetches a single bank account by its ID. (READ ONE)
   * @param id The ID of the account to fetch.
   * @returns An Observable of a single BankAccount object.
   */
  getAccountById(id: number): Observable<BankAccount> {
    return this.http.get<BankAccount>(`${this.apiUrl}/${id}`);
  }

  /**
   * Adds a new bank account to the JSON server. (CREATE)
   * @param account The BankAccount object to add.
   * @returns An Observable of the newly added BankAccount object.
   */
  addAccount(account: BankAccount): Observable<BankAccount> {
    return this.http.post<BankAccount>(this.apiUrl, account);
  }

  /**
   * Updates an existing bank account on the JSON server. (UPDATE)
   * Requires the `id` field to be present in the account object.
   * @param account The BankAccount object with updated data.
   * @returns An Observable of the updated BankAccount object.
   */
  updateAccount(account: BankAccount): Observable<BankAccount> {
    if (account.id === undefined) {
      throw new Error('Account ID is required for update operation.');
    }
    return this.http.put<BankAccount>(`${this.apiUrl}/${account.id}`, account);
  }

  /**
   * Deletes a bank account from the JSON server by its ID. (DELETE)
   * @param id The ID of the account to delete.
   * @returns An Observable that completes when the deletion is successful.
   */
  deleteAccount(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}