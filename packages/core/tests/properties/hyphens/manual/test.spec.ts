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
        features: ['properties.hyphens'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          hyphens: manual;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.hyphens.manual',
        '"manual" value specified as hyphens',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens',
      ),
    },
  ],
});
