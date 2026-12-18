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
        features: ['properties.ruby-overhang'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          ruby-overhang: spaces;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.ruby-overhang.spaces',
        '"spaces" value specified as ruby-overhang',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-overhang',
      ),
    },
  ],
});
