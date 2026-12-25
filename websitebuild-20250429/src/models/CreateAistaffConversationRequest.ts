// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAIStaffConversationRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. If you specify an independent brand knowledge base ID, an empty article session is created after ownership verification, and no site is created. If omitted, the original process applies.
   * 
   * @example
   * bkb_0123456789abcdef0123456789abcdef
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The text of the user question. The first 100 characters are truncated and used as the session title.
   * 
   * @example
   * Bathroom hardware products, featuring a brushed stainless steel surface with a modern silver-gray color tone, presenting a minimalist and textured style. The products include showerheads, faucets, and towel racks, all of which are rust-proof and corrosion-resistant, making them suitable for humid environments. The connections between components are precisely designed with hidden screw structures to enhance overall aesthetics. The faucets and showerheads support multiple water flow modes, and the handles operate smoothly, conforming to ergonomic design. All hardware components have passed the national water-saving certification, support cold and hot water connections, and are wall-mounted
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      knowledgeBaseId: 'KnowledgeBaseId',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      knowledgeBaseId: 'string',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

