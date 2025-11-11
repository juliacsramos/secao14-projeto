import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UsersPlaceholderListResponse } from '../types/user-placeholder-list-response';
@Injectable({
    providedIn: 'root'
})
export class UsersPlaceholderService {
    constructor(
        private readonly _httpClient: HttpClient
    ) {}

    getUsersPlaceholder(): Observable<UsersPlaceholderListResponse> {
        return this._httpClient.get('https://jsonplaceholder.typicode.com/users');
    }
}