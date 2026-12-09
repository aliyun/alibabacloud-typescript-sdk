// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMemoriesRequest extends $dara.Model {
  /**
   * @remarks
   * The agent ID defined by the caller. It cannot be empty when provided and can contain up to 128 UTF-8 bytes.
   * 
   * @example
   * agent-001
   */
  agentId?: string;
  /**
   * @remarks
   * The maximum number of records to return per page. Default value: 50. Valid values: 1 to 100.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next page. Omit this parameter for the first query. To query the next page, use the value returned in the previous response and keep other filtering conditions unchanged.
   * 
   * @example
   * eyJvZmZzZXQiOjEwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The session ID defined by the caller. It cannot be empty when provided and can contain up to 128 UTF-8 bytes.
   * 
   * @example
   * session-001
   */
  sessionId?: string;
  /**
   * @remarks
   * The memory source used for filtering. Valid values: session_extraction, content_extraction, and direct.
   * 
   * @example
   * session_extraction
   */
  source?: string;
  /**
   * @remarks
   * The business team ID defined by the caller. It cannot be empty when provided and can contain up to 128 UTF-8 bytes.
   * 
   * @example
   * team-001
   */
  teamId?: string;
  /**
   * @remarks
   * The memory types used for filtering, passed as a JSON array string. Valid values: semantic, skill, user_profile, and session_summary. If this parameter is omitted or set to [], no filtering by type is applied.
   * 
   * @example
   * ["semantic"]
   */
  types?: string;
  /**
   * @remarks
   * The start time for filtering by update time, in RFC 3339 format with a time zone.
   * 
   * @example
   * 2026-09-23T10:00:00Z
   */
  updatedAtFrom?: string;
  /**
   * @remarks
   * The end time for filtering by update time, in RFC 3339 format with a time zone.
   * 
   * @example
   * 2026-09-24T10:00:00Z
   */
  updatedAtTo?: string;
  /**
   * @remarks
   * The business user ID defined by the caller. It cannot be empty when provided and can contain up to 128 UTF-8 bytes.
   * 
   * @example
   * user-001
   */
  userId?: string;
  /**
   * @remarks
   * Specifies whether the memory is valid. A value of false indicates that the memory is revoked and is excluded from valid memory retrieval.
   */
  valid?: boolean;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      sessionId: 'sessionId',
      source: 'source',
      teamId: 'teamId',
      types: 'types',
      updatedAtFrom: 'updatedAtFrom',
      updatedAtTo: 'updatedAtTo',
      userId: 'userId',
      valid: 'valid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      sessionId: 'string',
      source: 'string',
      teamId: 'string',
      types: 'string',
      updatedAtFrom: 'string',
      updatedAtTo: 'string',
      userId: 'string',
      valid: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

