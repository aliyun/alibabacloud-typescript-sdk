// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReplaceKnowledgeBaseAdminsResponseBodyCreator extends $dara.Model {
  /**
   * @remarks
   * The mutable property.
   * 
   * @example
   * true
   */
  immutable?: boolean;
  /**
   * @remarks
   * The principal ID.
   * 
   * @example
   * 10001
   */
  principalId?: string;
  /**
   * @remarks
   * The principal name.
   * 
   * @example
   * Zhang San
   */
  principalName?: string;
  /**
   * @remarks
   * The principal type.
   * 
   * @example
   * USER
   */
  principalType?: string;
  /**
   * @remarks
   * The content of the readme file.
   * 
   * @example
   * CREATOR
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      immutable: 'immutable',
      principalId: 'principalId',
      principalName: 'principalName',
      principalType: 'principalType',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      immutable: 'boolean',
      principalId: 'string',
      principalName: 'string',
      principalType: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ReplaceKnowledgeBaseAdminsResponseBodyEffectiveApprovers extends $dara.Model {
  /**
   * @remarks
   * The list of principal IDs that grant the permissions.
   * 
   * @example
   * ["10001","group-1"]
   */
  sourcePrincipalIds?: string[];
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 10001
   */
  userId?: number;
  /**
   * @remarks
   * The username.
   * 
   * @example
   * Zhang San
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      sourcePrincipalIds: 'sourcePrincipalIds',
      userId: 'userId',
      userName: 'userName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourcePrincipalIds: { 'type': 'array', 'itemType': 'string' },
      userId: 'number',
      userName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.sourcePrincipalIds)) {
      $dara.Model.validateArray(this.sourcePrincipalIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ReplaceKnowledgeBaseAdminsResponseBodyPrincipals extends $dara.Model {
  /**
   * @remarks
   * The mutable property.
   * 
   * @example
   * true
   */
  immutable?: boolean;
  /**
   * @remarks
   * The employee ID of the person in charge. An empty value indicates that the person in charge is not modified.
   * 
   * @example
   * 10001
   */
  principalId?: string;
  /**
   * @remarks
   * The principal name.
   * 
   * @example
   * Zhang San
   */
  principalName?: string;
  /**
   * @remarks
   * The principal type.
   * 
   * @example
   * USER
   */
  principalType?: string;
  /**
   * @remarks
   * The source of the knowledge base.
   * 
   * **XMD** represents a service group knowledge base.
   * 
   * @example
   * CREATOR
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      immutable: 'immutable',
      principalId: 'principalId',
      principalName: 'principalName',
      principalType: 'principalType',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      immutable: 'boolean',
      principalId: 'string',
      principalName: 'string',
      principalType: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ReplaceKnowledgeBaseAdminsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The creator.
   */
  creator?: ReplaceKnowledgeBaseAdminsResponseBodyCreator;
  /**
   * @remarks
   * The folder ID.
   * 
   * @example
   * kb_001
   */
  directoryId?: string;
  /**
   * @remarks
   * The effective approvers after user groups are expanded and deduplicated.
   */
  effectiveApprovers?: ReplaceKnowledgeBaseAdminsResponseBodyEffectiveApprovers[];
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * ok
   */
  message?: string;
  /**
   * @remarks
   * The configured administrator principals.
   */
  principals?: ReplaceKnowledgeBaseAdminsResponseBodyPrincipals[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      creator: 'creator',
      directoryId: 'directoryId',
      effectiveApprovers: 'effectiveApprovers',
      message: 'message',
      principals: 'principals',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      creator: ReplaceKnowledgeBaseAdminsResponseBodyCreator,
      directoryId: 'string',
      effectiveApprovers: { 'type': 'array', 'itemType': ReplaceKnowledgeBaseAdminsResponseBodyEffectiveApprovers },
      message: 'string',
      principals: { 'type': 'array', 'itemType': ReplaceKnowledgeBaseAdminsResponseBodyPrincipals },
      requestId: 'string',
    };
  }

  validate() {
    if(this.creator && typeof (this.creator as any).validate === 'function') {
      (this.creator as any).validate();
    }
    if(Array.isArray(this.effectiveApprovers)) {
      $dara.Model.validateArray(this.effectiveApprovers);
    }
    if(Array.isArray(this.principals)) {
      $dara.Model.validateArray(this.principals);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

