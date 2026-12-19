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
        features: ['properties.white-space-collapse'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          white-space-collapse: preserve-spaces;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 40,
      message: messages.rejected(
        'properties.white-space-collapse.preserve-spaces',
        '"preserve-spaces" value specified as white-space-collapse',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space-collapse',
      ),
    },
  ],
});
