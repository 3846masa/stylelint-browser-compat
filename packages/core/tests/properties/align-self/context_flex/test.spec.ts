/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties', 'properties.align-self'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: flex;
          align-self: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 13,
      message: messages.partiallySupported(
        'properties.align-self.context_flex',
        '"align-self" in flex layout',
        'Chrome 30',
        'Older versions of the specification treat absolute positioned children as though they are a 0 by 0 flex item. Later specification versions take the children out of the flow and set their positions based on align and justify properties. Chrome implements the new behavior beginning with Chrome 52.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-self',
      ),
    },
  ],
});
