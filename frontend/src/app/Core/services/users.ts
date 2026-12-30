import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CreateUserRequest } from '../../models/UserDto';
import { UserListItem } from '../../models/UserDto';
import { UpdateProfileRequest, UserResponseDto } from '../../models/UserDto';

@Service()
export class Users {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/Users`;

  createAccount(body: CreateUserRequest) {
    return this.http.post(`${this.baseUrl}/createAccount`, body);
  }

  getUsers(search = '') {
  const params: Record<string, string> = search ? { search } : {};
  return this.http.get<UserListItem[]>(`${this.baseUrl}/listsOfUsers`, { params });
}

deactivate(id: number) {
  return this.http.patch<UserListItem>(`${this.baseUrl}/UserDeactivate/${id}`, {});
}

changeRole(id: number, roleId: number) {
  return this.http.patch<UserListItem>(`${this.baseUrl}/UserChangeRole/${id}/${roleId}`, {});
}

getMyProfile() {
  return this.http.get<UserResponseDto>(`${this.baseUrl}/myProfile`);
}

updateMyProfile(body: UpdateProfileRequest) {
  return this.http.put<UserResponseDto>(`${this.baseUrl}/updateYourProfile`, body);
}

uploadPhoto(file: File) {
  const data = new FormData();
  data.append('file', file);
  return this.http.post<UserResponseDto>(`${this.baseUrl}/uploadProfilePhoto`, data);
}

photoSrc(url: string | null | undefined) {
  return url ? environment.apiUrl.replace(/\/api$/, '') + url : 'admin-assets/img/avatars/av2.jpg';
}
}