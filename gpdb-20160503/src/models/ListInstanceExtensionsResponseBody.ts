// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstanceExtensionsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The current version.
   * 
   * @example
   * 1.0
   */
  currentVersion?: string;
  /**
   * @remarks
   * The description of the extension.
   * 
   * @example
   * citext usage
   */
  description?: string;
  /**
   * @remarks
   * The ID of the extension.
   * 
   * @example
   * 1
   */
  extensionId?: string;
  /**
   * @remarks
   * The databases where the extension is installed.
   * 
   * @example
   * test
   */
  installedDatabases?: string;
  /**
   * @remarks
   * Specifies whether the instance must be restarted to install the extension.
   * 
   * @example
   * false
   */
  isInstallNeedRestart?: boolean;
  /**
   * @remarks
   * The latest version.
   * 
   * @example
   * 1.1
   */
  latestVersion?: string;
  /**
   * @remarks
   * The name of the extension.
   * 
   * @example
   * citext
   */
  name?: string;
  /**
   * @remarks
   * The status of the extension.
   * 
   * @example
   * installed
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      currentVersion: 'CurrentVersion',
      description: 'Description',
      extensionId: 'ExtensionId',
      installedDatabases: 'InstalledDatabases',
      isInstallNeedRestart: 'IsInstallNeedRestart',
      latestVersion: 'LatestVersion',
      name: 'Name',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentVersion: 'string',
      description: 'string',
      extensionId: 'string',
      installedDatabases: 'string',
      isInstallNeedRestart: 'boolean',
      latestVersion: 'string',
      name: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstanceExtensionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The extensions.
   */
  items?: ListInstanceExtensionsResponseBodyItems[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries on the current page.
   * 
   * @example
   * 20
   */
  pageRecordCount?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 7565770E-7C45-462D-BA4A-8A5396F2CAD1
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalRecordCount?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      pageNumber: 'PageNumber',
      pageRecordCount: 'PageRecordCount',
      requestId: 'RequestId',
      totalRecordCount: 'TotalRecordCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListInstanceExtensionsResponseBodyItems },
      pageNumber: 'number',
      pageRecordCount: 'number',
      requestId: 'string',
      totalRecordCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

