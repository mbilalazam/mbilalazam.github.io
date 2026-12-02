# based on https://distresssignal.org/busting-css-cache-with-jekyll-md5-hash
# https://gist.github.com/BryanSchuetz/2ee8c115096d7dd98f294362f6a667db
module Jekyll
  module CacheBust
    class CacheDigester
      require 'digest/md5'
      require 'pathname'

      attr_accessor :file_name, :directory

      def initialize(file_name:, directory: nil)
        self.file_name = file_name
        self.directory = directory
      end

      def digest!
        [file_name, '?', Digest::MD5.hexdigest(file_contents)].join
      end

      private

      def directory_files_content
        target_path = File.join(directory, '**', '*')
        files = Dir[target_path].reject { |f| File.directory?(f) }.sort
        # Dir[] order is filesystem-dependent, so sort it: the digest must
        # depend on the content, not on the order the entries come back in.
        files.push(source_stylesheet).compact.map { |f| File.read(f) }.join
      end

      # The Sass source behind the requested stylesheet. assets/css/main.css
      # is generated from assets/css/main.scss, which carries the @import list
      # and so can change the output without any file under _sass/ changing.
      def source_stylesheet
        index = file_name.index('assets/')
        return nil if index.nil?

        path = file_name.slice(index..-1).sub(/\.css\z/, '.scss')
        File.exist?(path) ? path : nil
      end

      def file_content
        local_file_name = file_name.slice((file_name.index('assets/')..-1))
        File.read(local_file_name)
      end

      def file_contents
        is_directory? ? file_content : directory_files_content
      end

      def is_directory?
        directory.nil?
      end
    end

    def bust_file_cache(file_name)
      CacheDigester.new(file_name: file_name, directory: nil).digest!
    end

    # 'assets/_sass' does not exist in this repo -- al-folio keeps its Sass in
    # _sass/ at the root. Dir[] therefore matched nothing, the digest was taken
    # over an empty string, and every build emitted the same cache-buster
    # (d41d8cd98f00b204e9800998ecf8427e, the md5 of ""). main.css consequently
    # had a URL that never changed, so returning visitors kept whatever copy
    # their browser had cached, however old.
    def bust_css_cache(file_name)
      CacheDigester.new(file_name: file_name, directory: '_sass').digest!
    end
  end
end

Liquid::Template.register_filter(Jekyll::CacheBust)