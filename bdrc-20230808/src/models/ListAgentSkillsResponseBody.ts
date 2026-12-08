// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentSkillsResponseBodyDataContent extends $dara.Model {
  /**
   * @remarks
   * The skill name.
   * 
   * @example
   * alibabacloud-cloudbackup-skill
   */
  skillName?: string;
  /**
   * @remarks
   * The skill scope.
   * 
   * @example
   * system
   */
  skillScope?: string;
  static names(): { [key: string]: string } {
    return {
      skillName: 'SkillName',
      skillScope: 'SkillScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      skillName: 'string',
      skillScope: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentSkillsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of skills.
   */
  content?: ListAgentSkillsResponseBodyDataContent[];
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. An empty value indicates that no more data is available.
   * 
   * @example
   * MTA=
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of skills.
   * 
   * @example
   * 4
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': ListAgentSkillsResponseBodyDataContent },
      maxResults: 'number',
      nextToken: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentSkillsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListAgentSkillsResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 700683DE-***-7DF9
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListAgentSkillsResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

