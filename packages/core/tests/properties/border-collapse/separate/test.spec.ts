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
        features: ['properties.border-collapse'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-collapse: separate;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.border-collapse.separate',
        '"separate" value specified as border-collapse',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse',
      ),
    },
  ],
});
