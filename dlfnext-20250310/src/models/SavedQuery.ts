// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SavedQueryResource } from "./SavedQueryResource";


export class SavedQuery extends $dara.Model {
  /**
   * @remarks
   * 归属文件夹 ID，首期仅支持空字符串，表示根目录。
   * 
   * This parameter is required.
   */
  categoryId?: string;
  /**
   * @remarks
   * 创建时间，Unix epoch 毫秒，由服务端生成，创建后不变。
   * 
   * This parameter is required.
   */
  createdAt?: number;
  /**
   * @remarks
   * 创建者阿里云 UID，由服务端从认证身份取得，创建后不变。
   * 
   * This parameter is required.
   */
  createdBy?: string;
  /**
   * @remarks
   * 默认 Catalog 名称，沿用 SubmitQuery；非 null 时为 1–128 个 Unicode 字符，不能全为空白，原样保存。更新时改变 Catalog 须同时提交 defaultDatabase 或 null。
   * 
   * This parameter is required.
   * 
   * **if can be null:**
   * true
   */
  defaultCatalog?: string;
  /**
   * @remarks
   * 默认 Database 名称；非 null 时为 1–128 个 Unicode 字符，不能全为空白。defaultCatalog 为 null 时必须为 null。
   * 
   * This parameter is required.
   * 
   * **if can be null:**
   * true
   */
  defaultDatabase?: string;
  /**
   * @remarks
   * 脚本 ID，格式为 sq_ 加 32 位小写十六进制 UUID。
   * 
   * This parameter is required.
   */
  id?: string;
  /**
   * @remarks
   * 脚本名称；去除两端空白后为 1–128 个 Unicode 字符，不能含控制字符，允许重名。
   * 
   * This parameter is required.
   */
  name?: string;
  /**
   * @remarks
   * DLF 查询资源；提交时必须同时提供 provider、spec。
   * 
   * This parameter is required.
   */
  resource?: SavedQueryResource;
  /**
   * @remarks
   * SQL 原文，可为空字符串、DDL、DML、多条或未完成 SQL；最多 65536 个 UTF-8 字节。保存时不解析、不执行、不去除空白。
   * 
   * This parameter is required.
   */
  sql?: string;
  /**
   * @remarks
   * 脚本类型，固定为 SQL。
   * 
   * This parameter is required.
   */
  type?: string;
  /**
   * @remarks
   * 最后修改时间，Unix epoch 毫秒，由服务端生成。
   * 
   * This parameter is required.
   */
  updatedAt?: number;
  /**
   * @remarks
   * 最后修改者阿里云 UID，由服务端从认证身份取得。
   * 
   * This parameter is required.
   */
  updatedBy?: string;
  /**
   * @remarks
   * 脚本版本；创建为 1，每次成功更新递增。更新请求携带最近读取或上次更新返回的版本。
   * 
   * This parameter is required.
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'categoryId',
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      defaultCatalog: 'defaultCatalog',
      defaultDatabase: 'defaultDatabase',
      id: 'id',
      name: 'name',
      resource: 'resource',
      sql: 'sql',
      type: 'type',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'string',
      createdAt: 'number',
      createdBy: 'string',
      defaultCatalog: 'string',
      defaultDatabase: 'string',
      id: 'string',
      name: 'string',
      resource: SavedQueryResource,
      sql: 'string',
      type: 'string',
      updatedAt: 'number',
      updatedBy: 'string',
      version: 'number',
    };
  }

  validate() {
    if(this.resource && typeof (this.resource as any).validate === 'function') {
      (this.resource as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

