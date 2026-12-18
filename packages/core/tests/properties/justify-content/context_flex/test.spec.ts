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
        features: ['properties', 'properties.justify-content'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: flex;
          justify-content: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 18,
      message: messages.partiallySupported(
        'properties.justify-content.context_flex',
        '"justify-content" in flex layout',
        'Chrome 30',
        'Older versions of the specification treat absolute positioned children as though they are a 0 by 0 flex item. Later specification versions take the children out of the flow and set their positions based on align and justify properties. Chrome implements the new behavior beginning with Chrome 52.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content',
      ),
    },
  ],
});
