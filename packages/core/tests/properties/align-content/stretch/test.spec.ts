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
        features: ['properties.align-content'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          align-content: stretch;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.align-content.stretch',
        '"stretch" value specified as align-content',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content',
      ),
    },
  ],
});
