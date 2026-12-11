// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMemoryDetailResponseBodyGroupsItems extends $dara.Model {
  /**
   * @remarks
   * The body of the automatic memory, excluding the YAML frontmatter.
   * 
   * @example
   * Prefers concise answers
   */
  content?: string;
  /**
   * @remarks
   * The additional description of the automatic memory. An empty string is returned if no description is available.
   * 
   * @example
   * Preference summary from recent conversations
   */
  description?: string;
  /**
   * @remarks
   * The unique identifier of the automatic memory item, which is a relative OSS path.
   * 
   * @example
   * user/example.md
   */
  id?: string;
  /**
   * @remarks
   * The title of the automatic memory, derived from the file metadata or file name.
   * 
   * @example
   * Sample preference
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      description: 'description',
      id: 'id',
      title: 'title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      description: 'string',
      id: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryDetailResponseBodyGroups extends $dara.Model {
  /**
   * @remarks
   * The last modification time of the group as a UNIX timestamp in seconds. The value is null if no files exist.
   * 
   * @example
   * 1720000000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The list of automatic memory items under this type. An empty array is returned if no items exist.
   * 
   * @example
   * [{"id":"user/example.md","title":"Sample preference","content":"Prefers concise answers","description":"Preference summary from recent conversations"}]
   */
  items?: GetMemoryDetailResponseBodyGroupsItems[];
  /**
   * @remarks
   * The type of the automatic memory. Valid values: user, feedback, reference, and project.
   * 
   * @example
   * user
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      gmtModified: 'gmtModified',
      items: 'items',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtModified: 'number',
      items: { 'type': 'array', 'itemType': GetMemoryDetailResponseBodyGroupsItems },
      type: 'string',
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

export class GetMemoryDetailResponseBodyProfile extends $dara.Model {
  /**
   * @remarks
   * The full body of the manual memory. An empty string is returned if the memory has not been saved.
   * 
   * @example
   * Sample manual memory
   */
  content?: string;
  /**
   * @remarks
   * Indicates whether profile.md exists. The value is false if the file has not been saved.
   * 
   * @example
   * true
   */
  exists?: boolean;
  /**
   * @remarks
   * The last modification time of profile.md as a UNIX timestamp in seconds. The value is null if the file does not exist or its metadata cannot be retrieved.
   * 
   * @example
   * 1720000000
   */
  gmtModified?: number;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      exists: 'exists',
      gmtModified: 'gmtModified',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      exists: 'boolean',
      gmtModified: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of groups for automatically collected memories. An empty array is returned if no automatic memories exist.
   * 
   * @example
   * [{"type":"user","items":[{"id":"user/example.md","title":"Sample preference","content":"Prefers concise answers","description":"Preference summary from recent conversations"}],"gmtModified":1720000000}]
   */
  groups?: GetMemoryDetailResponseBodyGroups[];
  /**
   * @remarks
   * The error description.
   * 
   * @example
   * The current user is not an active member of the group cg_12345
   */
  message?: string;
  /**
   * @remarks
   * The manually added memory from profile.md, including the full content, existence status, and modification time.
   * 
   * @example
   * {"content":"Sample manual memory","exists":true,"gmtModified":1720000000}
   */
  profile?: GetMemoryDetailResponseBodyProfile;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      groups: 'groups',
      message: 'message',
      profile: 'profile',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      groups: { 'type': 'array', 'itemType': GetMemoryDetailResponseBodyGroups },
      message: 'string',
      profile: GetMemoryDetailResponseBodyProfile,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.groups)) {
      $dara.Model.validateArray(this.groups);
    }
    if(this.profile && typeof (this.profile as any).validate === 'function') {
      (this.profile as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

