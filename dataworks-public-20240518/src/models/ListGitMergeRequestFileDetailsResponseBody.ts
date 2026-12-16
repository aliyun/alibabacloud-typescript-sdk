// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGitMergeRequestFileDetailsResponseBodyFileDetailsSourceFile extends $dara.Model {
  /**
   * @remarks
   * The email address of the author.
   * 
   * @example
   * example
   */
  authorEmail?: string;
  /**
   * @remarks
   * The name of the author.
   * 
   * @example
   * example
   */
  authorName?: string;
  /**
   * @remarks
   * The ID of the last commit that modified the file.
   * 
   * @example
   * example
   */
  commitId?: string;
  /**
   * @remarks
   * The commit message.
   * 
   * @example
   * example
   */
  commitMessage?: string;
  /**
   * @remarks
   * The commit time in milliseconds.
   * 
   * @example
   * 1
   */
  committedTime?: number;
  /**
   * @remarks
   * The script content. This value may be empty.
   * 
   * @example
   * example
   */
  content?: string;
  /**
   * @remarks
   * The path of the file.
   * 
   * @example
   * example
   */
  path?: string;
  /**
   * @remarks
   * The FlowSpec JSON text.
   * 
   * @example
   * example
   */
  spec?: string;
  static names(): { [key: string]: string } {
    return {
      authorEmail: 'AuthorEmail',
      authorName: 'AuthorName',
      commitId: 'CommitId',
      commitMessage: 'CommitMessage',
      committedTime: 'CommittedTime',
      content: 'Content',
      path: 'Path',
      spec: 'Spec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorEmail: 'string',
      authorName: 'string',
      commitId: 'string',
      commitMessage: 'string',
      committedTime: 'number',
      content: 'string',
      path: 'string',
      spec: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitMergeRequestFileDetailsResponseBodyFileDetailsTargetFile extends $dara.Model {
  /**
   * @remarks
   * The email address of the author.
   * 
   * @example
   * example
   */
  authorEmail?: string;
  /**
   * @remarks
   * The name of the author.
   * 
   * @example
   * example
   */
  authorName?: string;
  /**
   * @remarks
   * The ID of the last commit that modified the file.
   * 
   * @example
   * example
   */
  commitId?: string;
  /**
   * @remarks
   * The commit message.
   * 
   * @example
   * example
   */
  commitMessage?: string;
  /**
   * @remarks
   * The commit time in milliseconds.
   * 
   * @example
   * 1
   */
  committedTime?: number;
  /**
   * @remarks
   * The script content. This value may be empty.
   * 
   * @example
   * example
   */
  content?: string;
  /**
   * @remarks
   * The path of the file.
   * 
   * @example
   * example
   */
  path?: string;
  /**
   * @remarks
   * The FlowSpec JSON text.
   * 
   * @example
   * example
   */
  spec?: string;
  static names(): { [key: string]: string } {
    return {
      authorEmail: 'AuthorEmail',
      authorName: 'AuthorName',
      commitId: 'CommitId',
      commitMessage: 'CommitMessage',
      committedTime: 'CommittedTime',
      content: 'Content',
      path: 'Path',
      spec: 'Spec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorEmail: 'string',
      authorName: 'string',
      commitId: 'string',
      commitMessage: 'string',
      committedTime: 'number',
      content: 'string',
      path: 'string',
      spec: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitMergeRequestFileDetailsResponseBodyFileDetails extends $dara.Model {
  /**
   * @remarks
   * The logical identifier of the object.
   * 
   * @example
   * example
   */
  logicalName?: string;
  /**
   * @remarks
   * The UUID of the object. This value may be empty.
   * 
   * @example
   * example
   */
  objectId?: string;
  /**
   * @remarks
   * The source file. This value is empty when the file is deleted.
   * 
   * @example
   * example
   */
  sourceFile?: ListGitMergeRequestFileDetailsResponseBodyFileDetailsSourceFile;
  /**
   * @remarks
   * The target file. This value is empty when the file is newly added.
   * 
   * @example
   * example
   */
  targetFile?: ListGitMergeRequestFileDetailsResponseBodyFileDetailsTargetFile;
  static names(): { [key: string]: string } {
    return {
      logicalName: 'LogicalName',
      objectId: 'ObjectId',
      sourceFile: 'SourceFile',
      targetFile: 'TargetFile',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logicalName: 'string',
      objectId: 'string',
      sourceFile: ListGitMergeRequestFileDetailsResponseBodyFileDetailsSourceFile,
      targetFile: ListGitMergeRequestFileDetailsResponseBodyFileDetailsTargetFile,
    };
  }

  validate() {
    if(this.sourceFile && typeof (this.sourceFile as any).validate === 'function') {
      (this.sourceFile as any).validate();
    }
    if(this.targetFile && typeof (this.targetFile as any).validate === 'function') {
      (this.targetFile as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitMergeRequestFileDetailsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the source and target files. The order is the same as that of the input parameters.
   * 
   * @example
   * example
   */
  fileDetails?: ListGitMergeRequestFileDetailsResponseBodyFileDetails[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * request-id
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      fileDetails: 'FileDetails',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileDetails: { 'type': 'array', 'itemType': ListGitMergeRequestFileDetailsResponseBodyFileDetails },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.fileDetails)) {
      $dara.Model.validateArray(this.fileDetails);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

